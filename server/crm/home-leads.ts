import "server-only"

import { type Attribution, deriveChannel, type LeadChannel } from "@/lib/attribution"
import {
  estimateHomeInsurance,
  HOME_GUARANTEES,
  HOME_HYPOTHESES,
  type HomeAnswers,
  type HomeEstimate,
  homeSummary,
} from "@/lib/habitation/estimate"
import type { HomeLeadSubmission } from "@/lib/habitation/schema"
import { type Journey, secondsToLead } from "@/lib/journey"

/** Quick home-insurance lead sent to the CRM (same endpoint as the quotes; `funnelType` tells them apart). */
export type HomeLeadPayload = {
  source: "safecourtage-web"
  funnelType: "home-insurance-estimator"
  reference: string
  /** The visitor left the contact, then saw the estimate. */
  stage: "estimate-lead"
  submittedAt: string
  channel: LeadChannel
  /** Keep `gclid` to upload offline conversions to Google Ads. */
  attribution: Attribution
  journey: (Journey & { secondsToLead: number | null }) | null
  /** `ip` is personal data: the CRM must delete it after a short period (e.g. 30 days). */
  security: { ip: string; userAgent: string; visitId: string | null; riskSignals: string[] }
  lead: { firstName: string; lastName: string; phone: string; email: string; comment: string; consent: true }
  home: {
    /** Raw answers (codes, see docs/crm-lead-webhook.md). */
    answers: HomeAnswers
    /** The same answers as readable label / value rows. */
    summary: { label: string; value: string }[]
    /** Recomputed here from the answers, never taken from the browser. */
    estimate: HomeEstimate
    /** The guarantees shown with the price. */
    guarantees: readonly string[]
    /** The pricing hypothesis shown to the visitor. */
    hypotheses: readonly string[]
  }
}

export function buildHomeLeadPayload(
  submission: HomeLeadSubmission,
  reference: string,
  client: { ip: string; userAgent: string; riskSignals: string[] },
  now: Date = new Date(),
): HomeLeadPayload {
  const { lead, answers, attribution = {}, journey, visitId } = submission
  return {
    source: "safecourtage-web",
    funnelType: "home-insurance-estimator",
    reference,
    stage: "estimate-lead",
    submittedAt: now.toISOString(),
    channel: deriveChannel(attribution),
    attribution,
    journey: journey ? { ...journey, secondsToLead: secondsToLead(journey, now) } : null,
    security: { ip: client.ip, userAgent: client.userAgent, visitId: visitId ?? null, riskSignals: client.riskSignals },
    lead: {
      firstName: lead.firstName,
      lastName: lead.lastName,
      phone: lead.phone,
      email: lead.email,
      comment: lead.comment,
      consent: lead.consent,
    },
    home: {
      answers,
      summary: homeSummary(answers).map(([label, value]) => ({ label, value })),
      estimate: estimateHomeInsurance(answers),
      guarantees: HOME_GUARANTEES,
      hypotheses: HOME_HYPOTHESES,
    },
  }
}
