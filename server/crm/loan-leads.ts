import "server-only"

import { type Attribution, deriveChannel, type LeadChannel } from "@/lib/attribution"
import { estimateLoanInsurance, LOAN_HYPOTHESES, type LoanAnswers, type LoanEstimate, loanSummary } from "@/lib/emprunteur/estimate"
import type { LoanLeadSubmission } from "@/lib/emprunteur/schema"
import { type Journey, secondsToLead } from "@/lib/journey"

/** Quick borrower-insurance lead sent to the CRM (same endpoint as the quotes; `funnelType` tells them apart). */
export type LoanLeadPayload = {
  source: "safecourtage-web"
  funnelType: "loan-insurance-estimator"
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
  loan: {
    /** Raw answers (codes, see docs/crm-lead-webhook.md). */
    answers: LoanAnswers
    /** The same answers as readable label / value rows. */
    summary: { label: string; value: string }[]
    /** Recomputed here from the answers, never taken from the browser. */
    estimate: LoanEstimate
    /** The pricing hypothesis shown to the visitor. */
    hypotheses: readonly string[]
  }
}

export function buildLoanLeadPayload(
  submission: LoanLeadSubmission,
  reference: string,
  client: { ip: string; userAgent: string; riskSignals: string[] },
  now: Date = new Date(),
): LoanLeadPayload {
  const { lead, answers, attribution = {}, journey, visitId } = submission
  return {
    source: "safecourtage-web",
    funnelType: "loan-insurance-estimator",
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
    loan: {
      answers,
      summary: loanSummary(answers).map(([label, value]) => ({ label, value })),
      estimate: estimateLoanInsurance(answers),
      hypotheses: LOAN_HYPOTHESES,
    },
  }
}
