/**
 * One-question-per-screen flow. Pure data: which questions exist, in which order,
 * which progress step each belongs to and which form fields it validates.
 */

export const STEPS = [
  { id: 1, label: "Profil" },
  { id: 2, label: "Situation" },
  { id: 3, label: "Besoins" },
] as const
export type StepNumber = (typeof STEPS)[number]["id"]

export const QUESTION_IDS = ["product", "subject", "birth", "situation", "postal", "needs"] as const
export type GenericQuestionId = (typeof QUESTION_IDS)[number]

/**
 * Car insurance asks what an insurer extranet needs instead of the generic profile questions,
 * one question per screen, most of them a single tap. Their content lives in `auto-screens.ts`.
 */
export const AUTO_QUESTION_IDS = [
  "autoBrand",
  "autoModel",
  "autoEnergy",
  "autoYear",
  "autoPlate",
  "autoFinancing",
  "autoUsage",
  "autoMileage",
  "autoParking",
  "autoPostal",
  "autoBirth",
  "autoLicense",
  "autoBonus",
  "autoInsured",
  "autoClaims",
  "autoTermination",
  "autoLicenseIssue",
  "autoSecondary",
  "autoSecondaryDates",
  "autoFormula",
] as const
export type AutoQuestionId = (typeof AUTO_QUESTION_IDS)[number]

export type QuestionId = GenericQuestionId | AutoQuestionId

const AUTO_IDS: ReadonlySet<string> = new Set(AUTO_QUESTION_IDS)
export const isAutoQuestion = (question: QuestionId): question is AutoQuestionId => AUTO_IDS.has(question)

export const QUESTION_STEP: Record<QuestionId, StepNumber> = {
  product: 1,
  subject: 1,
  birth: 1,
  situation: 2,
  postal: 2,
  needs: 3,
  autoBrand: 1,
  autoModel: 1,
  autoEnergy: 1,
  autoYear: 1,
  autoPlate: 1,
  autoFinancing: 1,
  autoUsage: 1,
  autoMileage: 1,
  autoParking: 1,
  autoPostal: 1,
  autoBirth: 2,
  autoLicense: 2,
  autoBonus: 2,
  autoInsured: 2,
  autoClaims: 2,
  autoTermination: 2,
  autoLicenseIssue: 2,
  autoSecondary: 2,
  autoSecondaryDates: 2,
  autoFormula: 3,
}

/** Progress labels: the car flow is about the vehicle, then the driver. */
export const AUTO_STEPS: Record<StepNumber, string> = { 1: "Véhicule", 2: "Conducteur", 3: "Formule" }

/** Fields whose errors belong to the question; `"all"` keeps every error of its schema. */
export const QUESTION_FIELDS: Record<GenericQuestionId, readonly string[] | "all"> = {
  product: ["insuranceType"],
  subject: ["beneficiaries"],
  birth: ["birthYear", "spouseBirthYear"],
  situation: ["regimeSocial"],
  postal: ["postalCode"],
  needs: [],
}

/** Single-choice questions move on as soon as an option is picked. */
export const AUTO_ADVANCE: ReadonlySet<QuestionId> = new Set(["product", "subject", "situation"])

/**
 * Insurance types where asking for birth year makes no UX sense: age does not
 * affect the simulated price (ageFactor returns 1) and real insurers don't ask it.
 */
export const SKIP_BIRTH_TYPES: ReadonlySet<string> = new Set([
  "habitation",
  "rcpro",
  "prevoyance",
  "animaux",
])

/** Questions already answered by the entry link (`?type=` / `?beneficiaries=`) are skipped. */
export function questionFlow(skip: {
  product: boolean
  subject: boolean
  birth?: boolean
  auto?: boolean
  autoBrand?: boolean
  /** Car flow: the second driver's dates are asked only when there is one. */
  secondaryDriver?: boolean
}): readonly QuestionId[] {
  if (skip.auto) {
    const autoFlow = AUTO_QUESTION_IDS.filter(
      (id) => !(id === "autoBrand" && skip.autoBrand) && !(id === "autoSecondaryDates" && !skip.secondaryDriver),
    )
    return skip.product ? autoFlow : ["product", ...autoFlow]
  }
  return QUESTION_IDS.filter(
    (id) =>
      !(id === "product" && skip.product) &&
      !(id === "subject" && skip.subject) &&
      !(id === "birth" && skip.birth),
  )
}

export function pickErrors(question: GenericQuestionId, errors: Record<string, string>): Record<string, string> {
  const fields = QUESTION_FIELDS[question]
  if (fields === "all") return errors
  return Object.fromEntries(Object.entries(errors).filter(([key]) => fields.includes(key)))
}
