"use client"

import { useCallback, useEffect, useRef } from "react"
import { trackAdsLeadConversion, trackEvent } from "@/features/analytics/track"
import type { FunnelEntry, Journey } from "@/lib/journey"
import type { QuestionId } from "./questions"
import type { FunnelState } from "./use-quote-funnel"

/**
 * Watches the funnel and reports each step to Google (Analytics + Ads), while keeping
 * the journey that is sent to the CRM with the lead. Event names are GA4-friendly:
 * quote_start → quote_step_complete → quote_offers_view → quote_contact_start → generate_lead.
 */
export function useFunnelTracking(entry: FunnelEntry, state: FunnelState, flow: readonly QuestionId[]) {
  const journey = useRef<Journey | null>(null)
  const lastIndex = useRef(state.index)
  const lastPhase = useRef(state.phase)
  /** Steps already reported to Google: answering again after "Retour" is not a new funnel step. */
  const reported = useRef(new Set<string>())
  const base = useRef({ funnel_entry: entry, insurance_type: state.insuranceType })
  base.current = { funnel_entry: entry, insurance_type: state.insuranceType }

  // Funnel opened (once per visit of the funnel, even when React re-runs effects).
  useEffect(() => {
    if (journey.current?.entry === entry) return
    journey.current = { entry, startedAt: new Date().toISOString(), stepsCompleted: [], backClicks: 0 }
    trackEvent("quote_start", base.current)
  }, [entry])

  const completeStep = useCallback(
    (index: number) => {
      const question = flow[index]
      if (!question) return
      journey.current?.stepsCompleted.push(question)
      if (reported.current.has(question)) return
      reported.current.add(question)
      trackEvent("quote_step_complete", { ...base.current, step_name: question, step_number: index + 1 })
    },
    [flow],
  )

  // Moving between questions: forward = answered, backward = hesitation.
  useEffect(() => {
    const previous = lastIndex.current
    lastIndex.current = state.index
    if (state.index > previous) completeStep(previous)
    else if (state.index < previous && journey.current) journey.current.backClicks += 1
  }, [state.index, completeStep])

  // Phase changes: offers shown, contact form opened, lead sent.
  useEffect(() => {
    const previous = lastPhase.current
    lastPhase.current = state.phase
    if (previous === state.phase) return

    if (state.phase === "offers" && previous === "questions") {
      completeStep(state.index)
      if (journey.current && !journey.current.offersViewedAt) journey.current.offersViewedAt = new Date().toISOString()
      trackEvent("quote_offers_view", base.current)
    }
    if (state.phase === "contact") {
      trackEvent("quote_contact_start", {
        ...base.current,
        contact_intent: state.contactIntent,
        offer_id: state.selectedOfferId ?? "none",
      })
    }
    if (state.phase === "done" && state.reference) {
      trackEvent("generate_lead", {
        ...base.current,
        contact_intent: state.contactIntent,
        offer_id: state.selectedOfferId ?? "none",
        lead_reference: state.reference,
      })
      trackAdsLeadConversion(state.reference)
    }
  }, [state.phase, state.index, state.contactIntent, state.selectedOfferId, state.reference, completeStep])

  /** Snapshot sent with the lead. */
  return useCallback((): Journey | undefined => {
    const current = journey.current
    return current ? { ...current, stepsCompleted: [...current.stepsCompleted] } : undefined
  }, [])
}
