"use client"

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react"
import { readVisitId } from "@/features/ad-guard/visit-store"
import { trackAdsLeadConversion, trackEvent } from "@/features/analytics/track"
import { readAttribution } from "@/features/attribution/attribution-store"
import type { GateContact } from "@/features/lead-contact/ContactGate"
import type { FunnelEntry, Journey } from "@/lib/journey"
import { PER_STEP_SCHEMAS, perAnswersSchema, perContactSchema } from "@/lib/per/schema"
import { type PerAnswers, type PerSimulation, RETIREMENT_AGE_DEFAULT, simulatePer } from "@/lib/per/simulation"
import type { LeadApiResponse } from "@/lib/quote/schema"

/** The five screens, in order. */
export const PER_STEPS = [
  { id: "statut", label: "Profil" },
  { id: "age", label: "Âge" },
  { id: "revenu", label: "Revenus" },
  { id: "foyer", label: "Foyer" },
  { id: "epargne", label: "Épargne" },
] as const

/** Raw form values: strings, "" until answered. */
export type PerForm = {
  status: string
  age: string
  retirementAge: string
  income: string
  family: string
  children: string
  spouseIncome: string
  mode: string
  initial: string
  monthly: string
}

export type PerContact = GateContact

type Submission = { status: "idle" } | { status: "submitting" } | { status: "error"; message: string }

type State = {
  /** Questions, then the contact (the lead), then the result. */
  phase: "questions" | "contact" | "done"
  index: number
  form: PerForm
  contact: PerContact
  errors: Record<string, string>
  submission: Submission
  reference: string | null
}

type Action =
  | { type: "set"; patch: Partial<PerForm> }
  | { type: "setContact"; patch: Partial<PerContact> }
  | { type: "errors"; errors: Record<string, string> }
  | { type: "goto"; index: number }
  | { type: "contact" }
  | { type: "backToQuestions" }
  | { type: "submitting" }
  | { type: "submitted"; reference: string }
  | { type: "failed"; message: string }

const INITIAL: State = {
  phase: "questions",
  index: 0,
  form: {
    status: "",
    age: "",
    retirementAge: String(RETIREMENT_AGE_DEFAULT),
    income: "",
    family: "",
    children: "0",
    spouseIncome: "",
    mode: "",
    initial: "",
    monthly: "",
  },
  contact: { firstName: "", lastName: "", phone: "", email: "", comment: "", website: "" },
  errors: {},
  submission: { status: "idle" },
  reference: null,
}

/** Removes the errors of the fields that just changed. */
function clearErrors(errors: Record<string, string>, patch: object): Record<string, string> {
  const keys = Object.keys(patch)
  if (!keys.some((key) => key in errors)) return errors
  return Object.fromEntries(Object.entries(errors).filter(([key]) => !keys.includes(key)))
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "set":
      return { ...state, form: { ...state.form, ...action.patch }, errors: clearErrors(state.errors, action.patch) }
    case "setContact":
      return { ...state, contact: { ...state.contact, ...action.patch }, errors: clearErrors(state.errors, action.patch) }
    case "errors":
      return { ...state, errors: action.errors }
    case "goto":
      return { ...state, index: action.index, errors: {} }
    case "contact":
      return { ...state, phase: "contact", errors: {} }
    case "backToQuestions":
      return { ...state, phase: "questions", errors: {}, submission: { status: "idle" } }
    case "submitting":
      return { ...state, submission: { status: "submitting" } }
    case "submitted":
      return { ...state, phase: "done", reference: action.reference, submission: { status: "idle" } }
    case "failed":
      return { ...state, submission: { status: "error", message: action.message } }
  }
}

function fieldErrors(issues: readonly { path: readonly PropertyKey[]; message: string }[]): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form")
    errors[key] ??= issue.message
  }
  return errors
}

function isLeadApiResponse(value: unknown): value is LeadApiResponse {
  if (typeof value !== "object" || value === null || !("status" in value)) return false
  if (value.status === "success") return "reference" in value && typeof value.reference === "string"
  return value.status === "error" && "message" in value && typeof value.message === "string"
}

/** Where the simulator is shown: the site's own page, or the ad landing page. */
export type PerEntry = Extract<FunnelEntry, "site" | "lp-per">

export function usePerSimulator(entry: PerEntry) {
  const baseEvent = useMemo(() => ({ funnel_entry: entry, insurance_type: "per" }), [entry])
  const [state, dispatch] = useReducer(reducer, INITIAL)
  const journey = useRef<Journey | null>(null)
  const reported = useRef(new Set<string>())

  useEffect(() => {
    if (journey.current) return
    journey.current = { entry, startedAt: new Date().toISOString(), stepsCompleted: [], backClicks: 0 }
    trackEvent("quote_start", baseEvent)
  }, [entry, baseEvent])

  const answers = useMemo((): PerAnswers | null => {
    const parsed = perAnswersSchema.safeParse(state.form)
    return parsed.success ? parsed.data : null
  }, [state.form])
  const simulation = useMemo((): PerSimulation | null => (answers ? simulatePer(answers) : null), [answers])

  const completeStep = useCallback(
    (index: number) => {
      const step = PER_STEPS[index]
      if (!step) return
      journey.current?.stepsCompleted.push(step.id)
      if (reported.current.has(step.id)) return
      reported.current.add(step.id)
      trackEvent("quote_step_complete", { ...baseEvent, step_name: step.id, step_number: index + 1 })
    },
    [baseEvent],
  )

  /** Checks the current step with `patch` applied, then moves on (to the result after the last step). */
  const next = useCallback(
    (patch: Partial<PerForm> = {}) => {
      const form = { ...state.form, ...patch }
      if (Object.keys(patch).length > 0) dispatch({ type: "set", patch })
      const check = PER_STEP_SCHEMAS[state.index]?.safeParse(form)
      if (!check) return
      if (!check.success) {
        dispatch({ type: "errors", errors: fieldErrors(check.error.issues) })
        return
      }
      completeStep(state.index)
      if (state.index < PER_STEPS.length - 1) {
        dispatch({ type: "goto", index: state.index + 1 })
        return
      }
      dispatch({ type: "contact" })
    },
    [state.form, state.index, completeStep],
  )

  const back = useCallback(() => {
    if (state.phase === "contact") {
      if (journey.current) journey.current.backClicks += 1
      dispatch({ type: "backToQuestions" })
      return
    }
    if (state.index === 0) return
    if (journey.current) journey.current.backClicks += 1
    dispatch({ type: "goto", index: state.index - 1 })
  }, [state.index, state.phase])

  const submitContact = useCallback(async () => {
    const contact = perContactSchema.safeParse(state.contact)
    if (!contact.success) {
      dispatch({ type: "errors", errors: fieldErrors(contact.error.issues) })
      return
    }
    if (!answers) return
    dispatch({ type: "submitting" })
    try {
      const response = await fetch("/api/crm/per-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead: { ...contact.data, consent: true },
          answers: state.form,
          attribution: readAttribution(),
          journey: journey.current ?? undefined,
          visitId: readVisitId(),
          website: state.contact.website || undefined,
        }),
      })
      const json: unknown = await response.json().catch(() => null)
      if (isLeadApiResponse(json) && json.status === "success") {
        dispatch({ type: "submitted", reference: json.reference })
        trackEvent("generate_lead", { ...baseEvent, lead_reference: json.reference })
        trackEvent("quote_offers_view", baseEvent)
        trackAdsLeadConversion(json.reference)
        return
      }
      dispatch({ type: "failed", message: isLeadApiResponse(json) && json.status === "error" ? json.message : "Une erreur est survenue." })
    } catch {
      dispatch({ type: "failed", message: "Connexion impossible. Vérifiez votre réseau et réessayez." })
    }
  }, [state.contact, state.form, answers, baseEvent])

  return { state, dispatch, answers, simulation, next, back, submitContact }
}

export type PerSimulatorApi = ReturnType<typeof usePerSimulator>
