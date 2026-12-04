import "server-only"

import { z } from "zod"
import { type SimulatedOffer, simulateOffers } from "@/lib/fake-comparator"
import { type Attribution, deriveChannel, type LeadChannel } from "@/lib/attribution"
import type { LeadSubmission } from "@/lib/quote/schema"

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
  lead: {
    civility: string
    firstName: string
    lastName: string
    email: string
    phone: string
    postalCode: string
    preferredCallback: string
    consent: true
  }
  quoteRequest: {
    insuranceType: LeadSubmission["quoteRequest"]["insuranceType"]
    beneficiaries: string
    profile: { birthYear: string; spouseBirthYear: string; regimeSocial: string }
    coverageNeeds: Record<string, string>
    selectedPlan: SimulatedOffer | null
    simulatedOffers: SimulatedOffer[]
  }
}

/**
 * Builds the CRM payload. Offers are recomputed server-side from the validated
 * request so the CRM never receives client-forged prices.
 */
export function buildCrmPayload(
  submission: LeadSubmission,
  reference: string,
  now: Date = new Date(),
): CrmLeadPayload {
  const { lead, quoteRequest, selectedPlanId, attribution = {} } = submission
  const offers = simulateOffers({
    insuranceType: quoteRequest.insuranceType,
    beneficiaries: quoteRequest.beneficiaries,
    birthYear: Number(quoteRequest.profile.birthYear),
    spouseBirthYear: quoteRequest.profile.spouseBirthYear ? Number(quoteRequest.profile.spouseBirthYear) : undefined,
    regimeSocial: quoteRequest.profile.regimeSocial,
    postalCode: lead.postalCode,
    coverageNeeds: quoteRequest.coverageNeeds,
    referenceYear: now.getFullYear(),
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
    lead: {
      civility: lead.civility,
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      postalCode: lead.postalCode,
      preferredCallback: lead.preferredCallback,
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
      selectedPlan,
      simulatedOffers: offers,
    },
  }
}

export type ForwardResult = { status: "sent"; reference: string } | { status: "failed"; reason: string }

export function makeReference(): string {
  return `SC-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
}

/**
 * Forwards the payload to the CRM configured by `CRM_ENDPOINT`.
 * Without an endpoint (local dev), the payload is logged and accepted.
 */
export async function forwardLeadToCrm(payload: CrmLeadPayload): Promise<ForwardResult> {
  const env = readCrmEnv()
  const { reference } = payload

  if (!env.CRM_ENDPOINT) {
    if (process.env.NODE_ENV === "production") {
      return { status: "failed", reason: "CRM_ENDPOINT is not configured" }
    }
    console.info("[crm] CRM_ENDPOINT not set — lead not forwarded (dev mode).", {
      reference,
      insuranceType: payload.quoteRequest.insuranceType,
      stage: payload.stage,
    })
    return { status: "sent", reference }
  }

  try {
    const response = await fetch(env.CRM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": `${reference}:${payload.stage}`,
        ...(env.CRM_API_KEY ? { Authorization: `Bearer ${env.CRM_API_KEY}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    })
    if (!response.ok) {
      return { status: "failed", reason: `CRM responded with ${response.status}` }
    }
    return { status: "sent", reference }
  } catch (error) {
    return { status: "failed", reason: error instanceof Error ? error.message : "Unknown CRM error" }
  }
}
