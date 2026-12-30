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
 * Car insurance asks what an insurer extranet needs instead of the generic profile questions, on three
 * step pages (vehicle, driver, usage). Each page asks its questions one under the other: an answered
 * question folds into a summary line and the next one appears. Their content lives in `auto-screens.ts`.
 */
export const AUTO_QUESTION_IDS = ["autoVehicle", "autoDriver", "autoUsage"] as const
export type AutoQuestionId = (typeof AUTO_QUESTION_IDS)[number]

/** The questions of the car step pages, in order. */
export const AUTO_ITEM_IDS = [
  "autoBrand",
  "autoModel",
  "autoEnergy",
  "autoYear",
  "autoPower",
  "autoBirth",
  "autoLicense",
  "autoCrm",
  "autoInsurance",
  "autoUsage",
  "autoPostal",
  "autoExtras",
] as const
export type AutoItemId = (typeof AUTO_ITEM_IDS)[number]

export const AUTO_SECTION_ITEMS: Record<AutoQuestionId, readonly AutoItemId[]> = {
  autoVehicle: ["autoBrand", "autoModel", "autoEnergy", "autoYear", "autoPower"],
  autoDriver: ["autoBirth", "autoLicense", "autoCrm", "autoInsurance"],
  autoUsage: ["autoUsage", "autoPostal", "autoExtras"],
}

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
  autoVehicle: 1,
  autoDriver: 2,
  autoUsage: 3,
}

/** Progress labels of the car flow. */
export const AUTO_STEPS: Record<StepNumber, string> = { 1: "Véhicule", 2: "Conducteur", 3: "Utilisation" }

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
}): readonly QuestionId[] {
  if (skip.auto) {
    return skip.product ? AUTO_QUESTION_IDS : ["product", ...AUTO_QUESTION_IDS]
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
