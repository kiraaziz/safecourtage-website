import "server-only"

import { z } from "zod"
import { type Attribution, deriveChannel, type LeadChannel } from "@/lib/attribution"
import { type SimulatedOffer, simulateOffers } from "@/lib/fake-comparator"
import { type Journey, secondsToLead } from "@/lib/journey"
import { type AutoDetails, autoQuoteFields, autoSummary } from "@/lib/quote/auto"
import { PRODUCTS } from "@/lib/quote/products"
import type { CallbackSlot, LeadSubmission } from "@/lib/quote/schema"

/* ── Environment (validated once, lazily) ────────────────────────── */

const crmEnvSchema = z.object({
  CRM_ENDPOINT: z.url().optional(),
  CRM_API_KEY: z.string().min(1).optional(),
})

function readCrmEnv() {
  const parsed = crmEnvSchema.safeParse({
    CRM_ENDPOINT: process.env.CRM_ENDPOINT || undefined,
    CRM_API_KEY: process.env.CRM_API_KEY || undefined,
  })
  if (!parsed.success) {
    throw new Error(`Invalid CRM configuration: ${parsed.error.message}`)
  }
  return parsed.data
}

/* ── Payload sent to the CRM ─────────────────────────────────────── */

export type CrmLeadPayload = {
  source: "safecourtage-web"
  funnelType: "mutualp-comparator"
  /** Stable lead id: the same value is sent again when the visitor picks a plan (CRM upsert key). */
  reference: string
  /** `comparator-viewed` = lead captured, results shown; `plan-selected` = visitor chose a formula. */
  stage: "comparator-viewed" | "plan-selected"
  submittedAt: string
  /** Lead source, computed server-side from `attribution`: filter on it in the CRM. */
  channel: LeadChannel
  /** Raw source data. Keep `gclid` to upload offline conversions to Google Ads. */
  attribution: Attribution
  /** What the visitor asked for after choosing a plan: a callback in `callbackSlot` or the quote by email. */
  followUp: { channel: "callback"; callbackSlot: CallbackSlot } | { channel: "email" } | null
  /** Funnel used ("lp-mutuelle-sante" = ad landing page) and how the visitor went through it. */
  journey: (Journey & { secondsToLead: number | null }) | null
  /** Click-fraud data. `ip` is personal data: the CRM must delete it after a short period (e.g. 30 days). */
  security: {
    ip: string
    userAgent: string
    /** Ad visit this lead came from: join it with the ad-visit reports. */
    visitId: string | null
    /** e.g. repeat-ip, fast-submit, no-journey, bot-user-agent. Empty = nothing suspicious. */
    riskSignals: string[]
  }
  lead: {
    civility: string
    firstName: string
    lastName: string
    email: string
    phone: string
    postalCode: string
    preferredCallback: string
    /** Free text left for the adviser; "" when none. */
    comment: string
    consent: true
  }
  quoteRequest: {
    insuranceType: LeadSubmission["quoteRequest"]["insuranceType"]
    beneficiaries: string
    profile: { birthYear: string; spouseBirthYear: string; regimeSocial: string }
    coverageNeeds: Record<string, string>
    /** Optional add-ons the visitor ticked, as labels (e.g. "Médecine douce"). */
    extras: string[]
    selectedPlan: SimulatedOffer | null
    simulatedOffers: SimulatedOffer[]
    /** Car quotes: the raw answers an insurer extranet asks for (codes, see docs/crm-lead-webhook.md). */
    auto: AutoDetails | null
    /** The same car answers as readable label / value rows. */
    autoSummary: { label: string; value: string }[] | null
  }
}

/**
 * Builds the CRM payload. Offers are recomputed server-side from the validated
 * request so the CRM never receives client-forged prices.
 */
export function buildCrmPayload(
  submission: LeadSubmission,
  reference: string,
  client: { ip: string; userAgent: string; riskSignals: string[] },
  now: Date = new Date(),
): CrmLeadPayload {
  const { lead, selectedPlanId, followUp, attribution = {}, journey, visitId } = submission
  const quoteRequest = withAutoFields(submission.quoteRequest)
  const offers = simulateOffers({
    insuranceType: quoteRequest.insuranceType,
    beneficiaries: quoteRequest.beneficiaries,
    birthYear: Number(quoteRequest.profile.birthYear),
    spouseBirthYear: quoteRequest.profile.spouseBirthYear ? Number(quoteRequest.profile.spouseBirthYear) : undefined,
    regimeSocial: quoteRequest.profile.regimeSocial,
    postalCode: lead.postalCode,
    coverageNeeds: quoteRequest.coverageNeeds,
    referenceYear: now.getFullYear(),
    auto: quoteRequest.auto,
    today: now,
  })
  const selectedPlan = selectedPlanId ? (offers.find((offer) => offer.id === selectedPlanId) ?? null) : null

  return {
    source: "safecourtage-web",
    funnelType: "mutualp-comparator",
    reference,
    stage: selectedPlan ? "plan-selected" : "comparator-viewed",
    submittedAt: now.toISOString(),
    channel: deriveChannel(attribution),
    attribution,
    followUp: selectedPlan && followUp ? followUp : null,
    journey: journey ? { ...journey, secondsToLead: secondsToLead(journey, now) } : null,
    security: { ip: client.ip, userAgent: client.userAgent, visitId: visitId ?? null, riskSignals: client.riskSignals },
    lead: {
      civility: lead.civility,
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      postalCode: lead.postalCode,
      preferredCallback: lead.preferredCallback,
      comment: lead.comment,
      consent: lead.consent,
    },
    quoteRequest: {
      insuranceType: quoteRequest.insuranceType,
      beneficiaries: quoteRequest.beneficiaries,
      profile: {
        birthYear: quoteRequest.profile.birthYear,
        spouseBirthYear: quoteRequest.profile.spouseBirthYear ?? "",
        regimeSocial: quoteRequest.profile.regimeSocial,
      },
      coverageNeeds: quoteRequest.coverageNeeds,
      extras: (quoteRequest.extras ?? []).map(
        (key) => PRODUCTS[quoteRequest.insuranceType].extras?.find((extra) => extra.key === key)?.label ?? key,
      ),
      selectedPlan,
      simulatedOffers: offers,
      auto: quoteRequest.auto ?? null,
      autoSummary: quoteRequest.auto ? autoSummary(quoteRequest.auto).map(([label, value]) => ({ label, value })) : null,
    },
  }
}

/** Car quotes: the generic fields (profile, cover levels) are recomputed from the car answers, never trusted. */
function withAutoFields(quoteRequest: LeadSubmission["quoteRequest"]): LeadSubmission["quoteRequest"] {
  const { auto } = quoteRequest
  if (!auto) return quoteRequest
  const derived = autoQuoteFields(auto, PRODUCTS.auto.coverage.map((category) => category.key))
  return {
    ...quoteRequest,
    beneficiaries: derived.beneficiaries,
    profile: { ...quoteRequest.profile, birthYear: derived.birthYear, regimeSocial: derived.regimeSocial },
    coverageNeeds: derived.coverageNeeds,
  }
}

/** What the forwarding needs from any payload: the upsert key, the stage and the kind of lead. */
export type CrmForwardable = { reference: string; stage: string; funnelType: string }

export type ForwardResult = { status: "sent"; reference: string } | { status: "failed"; reason: string }

export function makeReference(): string {
  return `SC-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
}

/**
 * Forwards a payload to the CRM configured by `CRM_ENDPOINT` (insurance quotes and PER simulations alike:
 * the CRM tells them apart by `funnelType`). Without an endpoint (local dev), the payload is logged and accepted.
 */
export async function forwardLeadToCrm(payload: CrmForwardable): Promise<ForwardResult> {
  const env = readCrmEnv()
  const { reference } = payload

  if (!env.CRM_ENDPOINT) {
    if (process.env.NODE_ENV === "production") {
      return { status: "failed", reason: "CRM_ENDPOINT is not configured" }
    }
    console.info("[crm] CRM_ENDPOINT not set — lead not forwarded (dev mode).", {
      reference,
      funnelType: payload.funnelType,
      stage: payload.stage,
    })
    return { status: "sent", reference }
  }

  const endpoint = env.CRM_ENDPOINT
  const attempt = async (): Promise<ForwardResult & { retryable: boolean }> => {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": `${reference}:${payload.stage}`,
          ...(env.CRM_API_KEY ? { Authorization: `Bearer ${env.CRM_API_KEY}` } : {}),
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        cache: "no-store",
      })
      if (response.ok) return { status: "sent", reference, retryable: false }
      // 4xx (bad key, invalid body) will fail again identically; 5xx / 429 are worth one retry.
      const retryable = response.status >= 500 || response.status === 429
      return { status: "failed", reason: `CRM responded with ${response.status}`, retryable }
    } catch (error) {
      return { status: "failed", reason: error instanceof Error ? error.message : "Unknown CRM error", retryable: true }
    }
  }

  // The CRM deduplicates on `reference`, so a retry can never create a second lead.
  let result = await attempt()
  if (result.status === "failed" && result.retryable) {
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    result = await attempt()
  }
  const { retryable: _retryable, ...forward } = result
  return forward
}

/** Two attempts plus the pause stay under ~13 s, so the visitor is never left hanging much longer. */
const ATTEMPT_TIMEOUT_MS = 6_000
const RETRY_DELAY_MS = 500
