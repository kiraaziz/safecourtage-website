"use client"

import { useRouter } from "next/navigation"
import { useCallback, useEffect, useMemo, useReducer, useRef } from "react"
import type { z } from "zod"
import { type CoverageLevel, type InsuranceType, PRODUCTS, requiresSpouse } from "@/lib/quote/products"
import {
  type CallbackSlot,
  type CIVILITIES,
  contactStepSchema,
  type LeadPayloadInput,
  profileStepSchema,
  refineProfileForProduct,
  subjectStepSchema,
} from "@/lib/quote/schema"
import { postLead, saveQuoteResult } from "./lead-client"
import { pickErrors, QUESTION_STEP, type QuestionId, questionFlow, type StepNumber } from "./questions"

export const RESULTS_PATH = "/devis/resultats"
/** Lets the visitor see their pick highlighted before the next question slides in. */
const AUTO_ADVANCE_DELAY_MS = 220

export type ProfileForm = { birthYear: string; spouseBirthYear: string; regimeSocial: string; postalCode: string }
export type ContactForm = {
  civility: (typeof CIVILITIES)[number] | ""
  firstName: string
  lastName: string
  email: string
  phone: string
  preferredCallback: CallbackSlot | ""
  consent: boolean
  website: string
}

export type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "redirecting" }
  | { status: "error"; message: string }

export type FunnelState = {
  index: number
  insuranceType: InsuranceType
  /** False until the visitor explicitly picks a product (nothing looks pre-selected). */
  productChosen: boolean
  beneficiaries: string
  profile: ProfileForm
  coverageNeeds: Record<string, CoverageLevel>
  contact: ContactForm
  errors: Record<string, string>
  submission: SubmissionState
}

export type Action =
  | { type: "setInsuranceType"; value: InsuranceType }
  | { type: "setBeneficiaries"; value: string }
  | { type: "setProfile"; field: keyof ProfileForm; value: string }
  | { type: "setCoverage"; key: string; value: CoverageLevel }
  | { type: "setContact"; patch: Partial<ContactForm> }
  | { type: "goTo"; index: number }
  | { type: "setErrors"; errors: Record<string, string> }
  | { type: "setSubmission"; submission: SubmissionState }

function defaultCoverage(type: InsuranceType): Record<string, CoverageLevel> {
  return Object.fromEntries(PRODUCTS[type].coverage.map((category) => [category.key, "moyen" as const]))
}

export function createInitialState({ insuranceType, beneficiaries }: FunnelPreset): FunnelState {
  return {
    index: 0,
    insuranceType,
    productChosen: false,
    beneficiaries: beneficiaries ?? "",
    profile: { birthYear: "", spouseBirthYear: "", regimeSocial: "", postalCode: "" },
    coverageNeeds: defaultCoverage(insuranceType),
    contact: {
      civility: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      preferredCallback: "",
      consent: false,
      website: "",
    },
    errors: {},
    submission: { status: "idle" },
  }
}

function withoutError(errors: Record<string, string>, ...keys: string[]): Record<string, string> {
  if (!keys.some((key) => key in errors)) return errors
  const next = { ...errors }
  for (const key of keys) delete next[key]
  return next
}

function reducer(state: FunnelState, action: Action): FunnelState {
  switch (action.type) {
    case "setInsuranceType":
      if (action.value === state.insuranceType) return state.productChosen ? state : { ...state, productChosen: true }
      return {
        ...state,
        insuranceType: action.value,
        productChosen: true,
        beneficiaries: "",
        profile: { ...state.profile, regimeSocial: "", spouseBirthYear: "" },
        coverageNeeds: defaultCoverage(action.value),
        errors: {},
      }
    case "setBeneficiaries":
      return { ...state, beneficiaries: action.value, errors: withoutError(state.errors, "beneficiaries") }
    case "setProfile":
      return {
        ...state,
        profile: { ...state.profile, [action.field]: action.value },
        errors: withoutError(state.errors, action.field),
      }
    case "setCoverage":
      return { ...state, coverageNeeds: { ...state.coverageNeeds, [action.key]: action.value } }
    case "setContact":
      return {
        ...state,
        contact: { ...state.contact, ...action.patch },
        errors: withoutError(state.errors, ...Object.keys(action.patch)),
        submission: state.submission.status === "error" ? { status: "idle" } : state.submission,
      }
    case "goTo":
      return { ...state, index: action.index, errors: {} }
    case "setErrors":
      return { ...state, errors: action.errors }
    case "setSubmission":
      return { ...state, submission: action.submission }
  }
}

function issuesToErrors(issues: readonly z.core.$ZodIssue[]): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of issues) {
    const key = String(issue.path[issue.path.length - 1] ?? "form")
    errors[key] ??= issue.message
  }
  return errors
}

/** Runs the schema owning the question and keeps only the errors of its own fields. */
export function validateQuestion(state: FunnelState, question: QuestionId): Record<string, string> {
  switch (question) {
    case "subject": {
      const result = subjectStepSchema.safeParse({
        insuranceType: state.insuranceType,
        beneficiaries: state.beneficiaries,
      })
      return result.success ? {} : pickErrors(question, issuesToErrors(result.error.issues))
    }
    case "birth":
    case "situation":
    case "postal": {
      const schema = profileStepSchema.superRefine((profile, ctx) =>
        refineProfileForProduct(state.insuranceType, state.beneficiaries, profile, ctx),
      )
      const needsSpouse = requiresSpouse(state.insuranceType, state.beneficiaries)
      const result = schema.safeParse({
        ...state.profile,
        spouseBirthYear: needsSpouse ? state.profile.spouseBirthYear : "",
      })
      return result.success ? {} : pickErrors(question, issuesToErrors(result.error.issues))
    }
    case "contact": {
      const result = contactStepSchema.safeParse(state.contact)
      return result.success ? {} : issuesToErrors(result.error.issues)
    }
    case "product":
    case "needs":
      return {}
  }
}

function toPayload(state: FunnelState, needsSpouse: boolean): LeadPayloadInput | null {
  const { contact } = state
  if (contact.civility === "" || contact.preferredCallback === "" || !contact.consent) return null
  return {
    lead: {
      civility: contact.civility,
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone,
      postalCode: state.profile.postalCode,
      preferredCallback: contact.preferredCallback,
      consent: true,
    },
    quoteRequest: {
      insuranceType: state.insuranceType,
      beneficiaries: state.beneficiaries,
      profile: {
        birthYear: state.profile.birthYear,
        spouseBirthYear: needsSpouse ? state.profile.spouseBirthYear : "",
        regimeSocial: state.profile.regimeSocial,
      },
      coverageNeeds: state.coverageNeeds,
    },
  }
}

/** What the entry link already answered. */
export type FunnelPreset = { insuranceType: InsuranceType; askProduct: boolean; beneficiaries?: string }

export function useQuoteFunnel(preset: FunnelPreset) {
  const router = useRouter()
  const [state, dispatch] = useReducer(reducer, preset, createInitialState)
  const skipProduct = !preset.askProduct
  const skipSubject = preset.beneficiaries !== undefined
  const flow = useMemo(() => questionFlow({ product: skipProduct, subject: skipSubject }), [skipProduct, skipSubject])
  const product = PRODUCTS[state.insuranceType]
  const needsSpouse = requiresSpouse(state.insuranceType, state.beneficiaries)
  const question: QuestionId = flow[state.index] ?? "contact"
  const step: StepNumber = QUESTION_STEP[question]
  const isLast = state.index === flow.length - 1

  // Pending auto-advance timer: cancelled on unmount or when the visitor navigates manually.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const clearTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])
  useEffect(() => clearTimer, [clearTimer])

  const next = useCallback(() => {
    clearTimer()
    const errors = validateQuestion(state, question)
    if (Object.keys(errors).length > 0) {
      dispatch({ type: "setErrors", errors })
      return
    }
    if (!isLast) dispatch({ type: "goTo", index: state.index + 1 })
  }, [state, question, isLast, clearTimer])

  /** Apply a single-choice answer, then move on (the choice is valid by construction). */
  const choose = useCallback(
    (action: Action) => {
      dispatch(action)
      clearTimer()
      const target = state.index + 1
      timer.current = setTimeout(() => dispatch({ type: "goTo", index: target }), AUTO_ADVANCE_DELAY_MS)
    },
    [state.index, clearTimer],
  )

  const back = useCallback(() => {
    clearTimer()
    if (state.index > 0) dispatch({ type: "goTo", index: state.index - 1 })
  }, [state.index, clearTimer])

  const submit = useCallback(async () => {
    const errors = validateQuestion(state, "contact")
    if (Object.keys(errors).length > 0) {
      dispatch({ type: "setErrors", errors })
      return
    }
    const payload = toPayload(state, needsSpouse)
    if (!payload) return

    dispatch({ type: "setSubmission", submission: { status: "submitting" } })
    const result = await postLead(payload, { website: state.contact.website })
    if (result.status === "error") {
      dispatch({ type: "setSubmission", submission: result })
      return
    }
    saveQuoteResult({ reference: result.reference, payload })
    dispatch({ type: "setSubmission", submission: { status: "redirecting" } })
    router.push(RESULTS_PATH)
  }, [state, needsSpouse, router])

  return { state, dispatch, product, needsSpouse, flow, question, step, isLast, next, choose, back, submit }
}

export type QuoteFunnelApi = ReturnType<typeof useQuoteFunnel>
