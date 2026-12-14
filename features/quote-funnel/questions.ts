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
export type QuestionId = (typeof QUESTION_IDS)[number]

export const QUESTION_STEP: Record<QuestionId, StepNumber> = {
  product: 1,
  subject: 1,
  birth: 1,
  situation: 2,
  postal: 2,
  needs: 3,
}

/** Fields whose errors belong to the question; `"all"` keeps every error of its schema. */
export const QUESTION_FIELDS: Record<QuestionId, readonly string[] | "all"> = {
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
export function questionFlow(skip: { product: boolean; subject: boolean; birth?: boolean }): readonly QuestionId[] {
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
