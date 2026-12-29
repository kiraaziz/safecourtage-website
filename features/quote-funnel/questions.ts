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

/** Car insurance asks what an insurer extranet needs instead of the generic profile questions. */
export const AUTO_QUESTION_IDS = [
  "autoBrand",
  "autoVehicle",
  "autoUsage",
  "autoParking",
  "autoDriver",
  "autoHistory",
  "autoSecondary",
  "autoFormula",
] as const

export type QuestionId = (typeof QUESTION_IDS)[number] | (typeof AUTO_QUESTION_IDS)[number]

export const QUESTION_STEP: Record<QuestionId, StepNumber> = {
  product: 1,
  subject: 1,
  birth: 1,
  situation: 2,
  postal: 2,
  needs: 3,
  autoBrand: 1,
  autoVehicle: 1,
  autoUsage: 1,
  autoParking: 1,
  autoDriver: 2,
  autoHistory: 2,
  autoSecondary: 2,
  autoFormula: 3,
}

/** Progress labels: the car flow is about the vehicle, then the driver. */
export const AUTO_STEPS: Record<StepNumber, string> = { 1: "Véhicule", 2: "Conducteur", 3: "Formule" }

/** Fields whose errors belong to the question; `"all"` keeps every error of its schema. */
export const QUESTION_FIELDS: Record<QuestionId, readonly string[] | "all"> = {
  product: ["insuranceType"],
  subject: ["beneficiaries"],
  birth: ["birthYear", "spouseBirthYear"],
  situation: ["regimeSocial"],
  postal: ["postalCode"],
  needs: [],
  autoBrand: "all",
  autoVehicle: "all",
  autoUsage: "all",
  autoParking: "all",
  autoDriver: "all",
  autoHistory: "all",
  autoSecondary: "all",
  autoFormula: "all",
}

/** Single-choice questions move on as soon as an option is picked. */
export const AUTO_ADVANCE: ReadonlySet<QuestionId> = new Set(["product", "subject", "situation", "autoBrand"])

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
}): readonly QuestionId[] {
  if (skip.auto) {
    const autoFlow = skip.autoBrand ? AUTO_QUESTION_IDS.filter((id) => id !== "autoBrand") : AUTO_QUESTION_IDS
    return skip.product ? autoFlow : ["product", ...autoFlow]
  }
  return QUESTION_IDS.filter(
    (id) =>
      !(id === "product" && skip.product) &&
      !(id === "subject" && skip.subject) &&
      !(id === "birth" && skip.birth),
  )
}

export function pickErrors(question: QuestionId, errors: Record<string, string>): Record<string, string> {
  const fields = QUESTION_FIELDS[question]
  if (fields === "all") return errors
  return Object.fromEntries(Object.entries(errors).filter(([key]) => fields.includes(key)))
}
