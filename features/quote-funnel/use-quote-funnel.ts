"use client"

import { useCallback, useEffect, useMemo, useReducer, useRef } from "react"
import type { z } from "zod"
import type { OfferId } from "@/lib/fake-comparator"
import type { FunnelEntry } from "@/lib/journey"
import {
  type AutoForm,
  autoDetailsSchema,
  autoDriverSchema,
  autoExtrasSchema,
  autoQuoteFields,
  autoUsageSchema,
  autoVehicleSchema,
  EMPTY_AUTO_FORM,
} from "@/lib/quote/auto"
import { type CoverageLevel, type InsuranceType, PRODUCTS, requiresChildren, requiresSpouse } from "@/lib/quote/products"
import {
  type CallbackSlot,
  type CIVILITIES,
  contactStepSchema,
  type FollowUp,
  type LeadPayloadInput,
  profileStepSchema,
  refineProfileForProduct,
  subjectStepSchema,
} from "@/lib/quote/schema"
import { AUTO_SCREENS, autoScreenFields } from "./auto-screens"
import { postLead } from "./lead-client"
import {
  AUTO_SECTION_ITEMS,
  type AutoItemId,
  type AutoQuestionId,
  isAutoQuestion,
  pickErrors,
  QUESTION_STEP,
  type QuestionId,
  questionFlow,
  SKIP_BIRTH_TYPES,
  type StepNumber,
} from "./questions"
import { useFunnelTracking } from "./use-funnel-tracking"

export const RESULTS_PATH = "/devis/resultats"
/** Lets the visitor see their pick highlighted before the next question slides in. */
const AUTO_ADVANCE_DELAY_MS = 220

export type ProfileForm = { birthYear: string; spouseBirthYear: string; regimeSocial: string; postalCode: string }
export type ContactForm = {
  civility: (typeof CIVILITIES)[number]
  firstName: string
  lastName: string
  email: string
  phone: string
  preferredCallback: CallbackSlot | ""
  consent: boolean
  website: string
}

/**
 * questions → contact (lead saved) → offers (results shown) → done (plan chosen).
 * Contact details are asked before the results, so every visitor who sees prices is a lead.
 */
export type FunnelPhase = "questions" | "contact" | "offers" | "done"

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
  childrenBirthYears: string[]
  coverageNeeds: Record<string, CoverageLevel>
  /** Keys of the optional add-ons the visitor ticked. */
  extras: string[]
  /** Car quotes: vehicle and driver answers. */
  auto: AutoForm
  /** Car quotes: questions answered and folded into their summary line, kept when going back. */
  autoConfirmed: AutoItemId[]
  contact: ContactForm
  errors: Record<string, string>
  submission: SubmissionState
  phase: FunnelPhase
  /** Offer the visitor chose on the results, with the follow-up asked for. */
  selectedOfferId: OfferId | null
  followUp: FollowUp | null
  /** Answer to a quote-by-email request: false when the email could not be sent. */
  emailSent: boolean | null
  /** Lead reference returned when the contact form is saved; resent with the chosen offer. */
  reference: string | null
}

export type Action =
  | { type: "setInsuranceType"; value: InsuranceType }
  | { type: "setBeneficiaries"; value: string }
  | { type: "setProfile"; field: keyof ProfileForm; value: string }
  | { type: "addChild" }
  | { type: "setChild"; index: number; value: string }
  | { type: "removeChild"; index: number }
  | { type: "setCoverage"; key: string; value: CoverageLevel }
  | { type: "toggleExtra"; key: string }
  | { type: "setAuto"; patch: Partial<AutoForm> }
  | { type: "confirmAuto"; item: AutoItemId }
  | { type: "editAuto"; item: AutoItemId }
  | { type: "setContact"; patch: Partial<ContactForm> }
  | { type: "goTo"; index: number }
  | { type: "setErrors"; errors: Record<string, string> }
  | { type: "setSubmission"; submission: SubmissionState }
  | { type: "goToContact" }
  | { type: "leadSaved"; reference: string }
  | { type: "planChosen"; offerId: OfferId; followUp: FollowUp; emailSent: boolean | null }
  | { type: "backToQuestions" }

function defaultCoverage(type: InsuranceType): Record<string, CoverageLevel> {
  return Object.fromEntries(PRODUCTS[type].coverage.map((category) => [category.key, "moyen" as const]))
}

export function createInitialState({ insuranceType, beneficiaries, autoBrand }: FunnelPreset): FunnelState {
  return {
    index: 0,
    insuranceType,
    productChosen: false,
    beneficiaries: beneficiaries ?? "",
    profile: { birthYear: "", spouseBirthYear: "", regimeSocial: "", postalCode: "" },
    childrenBirthYears: [],
    coverageNeeds: defaultCoverage(insuranceType),
    extras: [],
    auto: autoBrand ? { ...EMPTY_AUTO_FORM, brand: autoBrand } : EMPTY_AUTO_FORM,
    // A brand picked on the landing page is already answered.
    autoConfirmed: autoBrand ? ["autoBrand"] : [],
    contact: {
      civility: "M.",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      preferredCallback: "des-que-possible",
      consent: true,
      website: "",
    },
    errors: {},
    submission: { status: "idle" },
    phase: "questions",
    selectedOfferId: null,
    followUp: null,
    emailSent: null,
    reference: null,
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
        extras: [],
        errors: {},
      }
    case "setBeneficiaries": {
      const needsKids = action.value === "enfants" || action.value === "famille"
      return {
        ...state,
        beneficiaries: action.value,
        errors: withoutError(state.errors, "beneficiaries"),
        childrenBirthYears: needsKids && state.childrenBirthYears.length === 0 ? [""] : state.childrenBirthYears,
      }
    }
    case "setProfile":
      return {
        ...state,
        profile: { ...state.profile, [action.field]: action.value },
        errors: withoutError(state.errors, action.field),
      }
    case "addChild":
      return { ...state, childrenBirthYears: [...state.childrenBirthYears, ""] }
    case "setChild":
      return {
        ...state,
        childrenBirthYears: state.childrenBirthYears.map((v, i) => (i === action.index ? action.value : v)),
        errors: withoutError(state.errors, `childYear_${action.index}`),
      }
    case "removeChild":
      return {
        ...state,
        childrenBirthYears: state.childrenBirthYears.filter((_, i) => i !== action.index),
      }
    case "setCoverage":
      return { ...state, coverageNeeds: { ...state.coverageNeeds, [action.key]: action.value } }
    case "toggleExtra":
      return {
        ...state,
        extras: state.extras.includes(action.key)
          ? state.extras.filter((key) => key !== action.key)
          : [...state.extras, action.key],
      }
    case "setAuto":
      return {
        ...state,
        auto: { ...state.auto, ...action.patch },
        // A new brand empties the model: it must be asked again.
        autoConfirmed:
          action.patch.model === "" ? state.autoConfirmed.filter((item) => item !== "autoModel") : state.autoConfirmed,
        errors: withoutError(state.errors, ...Object.keys(action.patch)),
      }
    case "confirmAuto":
      return state.autoConfirmed.includes(action.item)
        ? state
        : { ...state, autoConfirmed: [...state.autoConfirmed, action.item], errors: {} }
    case "editAuto":
      return { ...state, autoConfirmed: state.autoConfirmed.filter((item) => item !== action.item), errors: {} }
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
    case "goToContact":
      return { ...state, phase: "contact", errors: {} }
    case "leadSaved":
      return { ...state, phase: "offers", reference: action.reference, submission: { status: "idle" } }
    case "planChosen":
      return {
        ...state,
        phase: "done",
        selectedOfferId: action.offerId,
        followUp: action.followUp,
        emailSent: action.emailSent,
        submission: { status: "idle" },
      }
    case "backToQuestions":
      return { ...state, phase: "questions", errors: {} }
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
  if (isAutoQuestion(question)) {
    return Object.assign({}, ...AUTO_SECTION_ITEMS[question].map((item) => validateAutoItem(state, item)))
  }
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
      const errors = result.success ? {} : pickErrors(question, issuesToErrors(result.error.issues))
      if (question === "birth" && requiresChildren(state.insuranceType, state.beneficiaries)) {
        const currentYear = new Date().getFullYear()
        for (const [i, year] of state.childrenBirthYears.entries()) {
          if (year === "") {
            errors[`childYear_${i}`] = "Saisissez l'année de naissance"
          } else if (!/^\d{4}$/.test(year) || Number(year) < 1920 || Number(year) > currentYear) {
            errors[`childYear_${i}`] = "Année de naissance invalide"
          }
        }
      }
      return errors
    }
    case "product":
    case "needs":
      return {}
  }
}

/** Every car rule; a screen keeps only the errors of the fields it asks. */
const AUTO_SCHEMAS: readonly z.ZodType[] = [autoVehicleSchema, autoDriverSchema, autoUsageSchema, autoExtrasSchema]

/** The question of a car step page asked now: the first one not answered yet (none once all are). */
export function activeAutoItem(state: FunnelState, section: AutoQuestionId): AutoItemId | undefined {
  return AUTO_SECTION_ITEMS[section].find((item) => !state.autoConfirmed.includes(item))
}

export function validateAutoItem(state: FunnelState, item: AutoItemId): Record<string, string> {
  const screen = AUTO_SCREENS[item]
  if (screen.kind === "postal") {
    const postal = profileStepSchema.shape.postalCode.safeParse(state.profile.postalCode)
    return postal.success ? {} : { postalCode: postal.error.issues[0]?.message ?? "Code postal invalide" }
  }
  const fields: readonly string[] = autoScreenFields(screen)
  const errors: Record<string, string> = {}
  for (const schema of AUTO_SCHEMAS) {
    const result = schema.safeParse(state.auto)
    if (result.success) continue
    for (const [field, message] of Object.entries(issuesToErrors(result.error.issues))) {
      if (fields.includes(field)) errors[field] ??= message
    }
  }
  return errors
}

function toPayload(state: FunnelState, needsSpouse: boolean, hasChildren: boolean): LeadPayloadInput | null {
  const { contact } = state
  if (contact.preferredCallback === "") return null
  const auto = state.insuranceType === "auto" ? autoDetailsSchema.safeParse(state.auto) : null
  if (auto && !auto.success) return null
  const derived = auto?.success
    ? autoQuoteFields(auto.data, PRODUCTS.auto.coverage.map((category) => category.key))
    : null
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
      beneficiaries: derived?.beneficiaries ?? state.beneficiaries,
      profile: {
        birthYear: derived?.birthYear ?? state.profile.birthYear,
        spouseBirthYear: needsSpouse ? state.profile.spouseBirthYear : "",
        childrenBirthYears: hasChildren ? state.childrenBirthYears.filter(Boolean) : [],
        regimeSocial: derived?.regimeSocial ?? state.profile.regimeSocial,
      },
      coverageNeeds: derived?.coverageNeeds ?? state.coverageNeeds,
      extras: derived ? [] : state.extras,
      ...(auto?.success ? { auto: auto.data } : {}),
    },
  }
}

/** What the entry link already answered. */
export type FunnelPreset = {
  insuranceType: InsuranceType
  askProduct: boolean
  beneficiaries?: string
  /** Car brand picked on a landing page: the brand question is skipped. */
  autoBrand?: string
}

export function useQuoteFunnel(preset: FunnelPreset, entry: FunnelEntry = "site") {
  const [state, dispatch] = useReducer(reducer, preset, createInitialState)
  const skipProduct = !preset.askProduct
  const skipSubject = preset.beneficiaries !== undefined
  const skipBirth = SKIP_BIRTH_TYPES.has(state.insuranceType)
  const isAuto = state.insuranceType === "auto"
  const flow = useMemo(
    () =>
      questionFlow({
        product: skipProduct,
        subject: skipSubject,
        birth: skipBirth,
        auto: isAuto,
      }),
    [skipProduct, skipSubject, skipBirth, isAuto],
  )
  const product = PRODUCTS[state.insuranceType]
  const needsSpouse = requiresSpouse(state.insuranceType, state.beneficiaries)
  const needsChildren = requiresChildren(state.insuranceType, state.beneficiaries)
  const question: QuestionId = flow[state.index] ?? "needs"
  const step: StepNumber = QUESTION_STEP[question]
  const isLast = state.index === flow.length - 1
  const readJourney = useFunnelTracking(entry, state, flow)

  // Pending auto-advance timer: cancelled on unmount or when the visitor navigates manually.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const clearTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])
  useEffect(() => clearTimer, [clearTimer])

  const goForward = useCallback(() => {
    dispatch(isLast ? { type: "goToContact" } : { type: "goTo", index: state.index + 1 })
  }, [isLast, state.index])

  /**
   * Car pages: saves the answer of `item` once `action` is applied. Valid → the question folds into
   * its summary line and the next one appears (or the next page, after the last one). Invalid → its
   * errors show. `delay` lets a tapped card show as selected first.
   */
  const confirmAuto = useCallback(
    (item: AutoItemId, action?: Action, delay = 0) => {
      clearTimer()
      if (action) dispatch(action)
      const after = action ? reducer(state, action) : state
      const errors = validateAutoItem(after, item)
      if (Object.keys(errors).length > 0) {
        dispatch({ type: "setErrors", errors })
        return
      }
      const section = isAutoQuestion(question) ? question : null
      const pageDone =
        section !== null &&
        AUTO_SECTION_ITEMS[section].every((other) => other === item || after.autoConfirmed.includes(other))
      const save = () => {
        dispatch({ type: "confirmAuto", item })
        if (pageDone) goForward()
      }
      if (delay > 0) timer.current = setTimeout(save, delay)
      else save()
    },
    [state, question, clearTimer, goForward],
  )

  /** Car pages: a tapped answer is saved and the next question follows. */
  const pickAuto = useCallback(
    (item: AutoItemId, action: Action) => confirmAuto(item, action, AUTO_ADVANCE_DELAY_MS),
    [confirmAuto],
  )

  /** Car pages: reopens an answered question. */
  const editAuto = useCallback(
    (item: AutoItemId) => {
      clearTimer()
      dispatch({ type: "editAuto", item })
    },
    [clearTimer],
  )

  const next = useCallback(() => {
    clearTimer()
    if (isAutoQuestion(question)) {
      const item = activeAutoItem(state, question)
      if (item) {
        confirmAuto(item)
        return
      }
    }
    const errors = validateQuestion(state, question)
    if (Object.keys(errors).length > 0) {
      dispatch({ type: "setErrors", errors })
      return
    }
    if (isLast) {
      dispatch({ type: "goToContact" })
    } else {
      dispatch({ type: "goTo", index: state.index + 1 })
    }
  }, [state, question, isLast, clearTimer, confirmAuto])

  /**
   * Apply a single-choice answer, then move on (the choice is valid by construction).
   * On the last question the contact step comes next.
   */
  const choose = useCallback(
    (action: Action) => {
      dispatch(action)
      clearTimer()
      const target: Action = isLast ? { type: "goToContact" } : { type: "goTo", index: state.index + 1 }
      timer.current = setTimeout(() => dispatch(target), AUTO_ADVANCE_DELAY_MS)
    },
    [state.index, isLast, clearTimer],
  )

  const back = useCallback(() => {
    clearTimer()
    if (state.index > 0) dispatch({ type: "goTo", index: state.index - 1 })
  }, [state.index, clearTimer])

  const backToQuestions = useCallback(() => {
    dispatch({ type: "backToQuestions" })
  }, [])

  const submitContact = useCallback(async () => {
    const result = contactStepSchema.safeParse(state.contact)
    if (!result.success) {
      dispatch({ type: "setErrors", errors: issuesToErrors(result.error.issues) })
      return
    }
    const payload = toPayload(state, needsSpouse, needsChildren)
    if (!payload) return

    dispatch({ type: "setSubmission", submission: { status: "submitting" } })
    const response = await postLead(payload, { website: state.contact.website, journey: readJourney() })
    if (response.status === "error") {
      dispatch({ type: "setSubmission", submission: { status: "error", message: response.message } })
      return
    }
    dispatch({ type: "leadSaved", reference: response.reference })
  }, [state, needsSpouse, needsChildren, readJourney])

  /**
   * Offer chosen on the results, with a callback day or the quote by email: updates the saved lead.
   * For email, the address may have been corrected, so it is checked again first.
   */
  const choosePlan = useCallback(
    async (offerId: OfferId, followUp: FollowUp) => {
      if (!state.reference || state.submission.status === "submitting") return
      if (followUp.channel === "email") {
        const email = contactStepSchema.shape.email.safeParse(state.contact.email)
        if (!email.success) {
          dispatch({ type: "setErrors", errors: issuesToErrors(email.error.issues.map((issue) => ({ ...issue, path: ["email"] }))) })
          return
        }
      }
      const payload = toPayload(state, needsSpouse, needsChildren)
      if (!payload) return
      dispatch({ type: "setSubmission", submission: { status: "submitting" } })
      const response = await postLead(payload, {
        reference: state.reference,
        selectedPlanId: offerId,
        followUp,
        journey: readJourney(),
      })
      if (response.status === "error") {
        dispatch({ type: "setSubmission", submission: { status: "error", message: response.message } })
        return
      }
      dispatch({ type: "planChosen", offerId, followUp, emailSent: response.emailSent ?? null })
    },
    [state, needsSpouse, needsChildren, readJourney],
  )

  return {
    entry,
    state,
    dispatch,
    product,
    needsSpouse,
    needsChildren,
    flow,
    question,
    step,
    isLast,
    next,
    choose,
    confirmAuto,
    pickAuto,
    editAuto,
    back,
    backToQuestions,
    submitContact,
    choosePlan,
  }
}

export type QuoteFunnelApi = ReturnType<typeof useQuoteFunnel>
