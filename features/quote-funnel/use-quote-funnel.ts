"use client"

import { useRouter } from "next/navigation"
import { useCallback, useReducer } from "react"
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

export const RESULTS_PATH = "/devis/resultats"

export const STEPS = [
  { id: 1, label: "Profil" },
  { id: 2, label: "Situation" },
  { id: 3, label: "Besoins" },
  { id: 4, label: "Coordonnées" },
] as const
export type StepNumber = (typeof STEPS)[number]["id"]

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
  step: StepNumber
  insuranceType: InsuranceType
  beneficiaries: string
  profile: ProfileForm
  coverageNeeds: Record<string, CoverageLevel>
  contact: ContactForm
  errors: Record<string, string>
  submission: SubmissionState
}

type Action =
  | { type: "setInsuranceType"; value: InsuranceType }
  | { type: "setBeneficiaries"; value: string }
  | { type: "setProfile"; field: keyof ProfileForm; value: string }
  | { type: "setCoverage"; key: string; value: CoverageLevel }
  | { type: "setContact"; patch: Partial<ContactForm> }
  | { type: "goTo"; step: StepNumber }
  | { type: "setErrors"; errors: Record<string, string> }
  | { type: "setSubmission"; submission: SubmissionState }

function defaultCoverage(type: InsuranceType): Record<string, CoverageLevel> {
  return Object.fromEntries(PRODUCTS[type].coverage.map((category) => [category.key, "moyen" as const]))
}

export function createInitialState(insuranceType: InsuranceType): FunnelState {
  return {
    step: 1,
    insuranceType,
    beneficiaries: "",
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
      if (action.value === state.insuranceType) return state
      return {
        ...state,
        insuranceType: action.value,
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
      return { ...state, step: action.step, errors: {} }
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

function validateStep(state: FunnelState): Record<string, string> {
  if (state.step === 1) {
    const result = subjectStepSchema.safeParse({
      insuranceType: state.insuranceType,
      beneficiaries: state.beneficiaries,
    })
    return result.success ? {} : issuesToErrors(result.error.issues)
  }
  if (state.step === 2) {
    const schema = profileStepSchema.superRefine((profile, ctx) =>
      refineProfileForProduct(state.insuranceType, state.beneficiaries, profile, ctx),
    )
    const needsSpouse = requiresSpouse(state.insuranceType, state.beneficiaries)
    const result = schema.safeParse({
      ...state.profile,
      spouseBirthYear: needsSpouse ? state.profile.spouseBirthYear : "",
    })
    return result.success ? {} : issuesToErrors(result.error.issues)
  }
  if (state.step === 4) {
    const result = contactStepSchema.safeParse(state.contact)
    return result.success ? {} : issuesToErrors(result.error.issues)
  }
  return {}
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

export function useQuoteFunnel(initialType: InsuranceType) {
  const router = useRouter()
  const [state, dispatch] = useReducer(reducer, initialType, createInitialState)
  const product = PRODUCTS[state.insuranceType]
  const needsSpouse = requiresSpouse(state.insuranceType, state.beneficiaries)

  const next = useCallback(() => {
    const errors = validateStep(state)
    if (Object.keys(errors).length > 0) {
      dispatch({ type: "setErrors", errors })
      return
    }
    if (state.step < 4) dispatch({ type: "goTo", step: (state.step + 1) as StepNumber })
  }, [state])

  const back = useCallback(() => {
    if (state.step > 1) dispatch({ type: "goTo", step: (state.step - 1) as StepNumber })
  }, [state.step])

  const submit = useCallback(async () => {
    const errors = validateStep(state)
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

  return { state, dispatch, product, needsSpouse, next, back, submit }
}

export type QuoteFunnelApi = ReturnType<typeof useQuoteFunnel>
