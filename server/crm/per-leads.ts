import "server-only"

import { type Attribution, deriveChannel, type LeadChannel } from "@/lib/attribution"
import { type Journey, secondsToLead } from "@/lib/journey"
import type { PerLeadSubmission } from "@/lib/per/schema"
import { PER_SETTINGS, type PerAnswers, type PerSimulation, perSummary, simulatePer } from "@/lib/per/simulation"

/** PER simulator lead sent to the CRM (same endpoint as the quotes; `funnelType` tells them apart). */
export type PerLeadPayload = {
  source: "safecourtage-web"
  funnelType: "per-simulator"
  reference: string
  /** The visitor saw the simulation, then left first name and phone. */
  stage: "simulation-lead"
  submittedAt: string
  channel: LeadChannel
  /** Keep `gclid` to upload offline conversions to Google Ads. */
  attribution: Attribution
  journey: (Journey & { secondsToLead: number | null }) | null
  /** `ip` is personal data: the CRM must delete it after a short period (e.g. 30 days). */
  security: { ip: string; userAgent: string; visitId: string | null; riskSignals: string[] }
  lead: { firstName: string; lastName: string; phone: string; email: string; comment: string; consent: true }
  per: {
    /** Raw answers (codes, see docs/crm-lead-webhook.md). */
    answers: PerAnswers
    /** The same answers as readable label / value rows. */
    summary: { label: string; value: string }[]
    /** Recomputed here from the answers, never taken from the browser. Without the year-by-year series. */
    simulation: Omit<PerSimulation, "series"> & { annualReturn: number }
  }
}

export function buildPerLeadPayload(
  submission: PerLeadSubmission,
  reference: string,
  client: { ip: string; userAgent: string; riskSignals: string[] },
  now: Date = new Date(),
): PerLeadPayload {
  const { lead, answers, attribution = {}, journey, visitId } = submission
  const { series: _series, ...simulation } = simulatePer(answers)
  return {
    source: "safecourtage-web",
    funnelType: "per-simulator",
    reference,
    stage: "simulation-lead",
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
    per: {
      answers,
      summary: perSummary(answers).map(([label, value]) => ({ label, value })),
      simulation: { ...simulation, annualReturn: PER_SETTINGS.annualReturn },
    },
  }
}
