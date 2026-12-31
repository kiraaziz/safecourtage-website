/**
 * Zod schemas of the PER simulator. Shared by the page (step validation, from the raw form strings)
 * and `/api/crm/per-leads` (trust boundary): the server checks the same rules and recomputes the simulation.
 */

import { z } from "zod"
import { visitIdSchema } from "@/lib/ad-visit"
import { attributionSchema } from "@/lib/attribution"
import { journeySchema } from "@/lib/journey"
import {
  AGE_MAX,
  AGE_MIN,
  CHILDREN_VALUES,
  FAMILY_SITUATIONS,
  hasInitial,
  hasMonthly,
  INCOME_MAX,
  INITIAL_MAX,
  INITIAL_MIN,
  MONTHLY_MAX,
  MONTHLY_MIN,
  PER_STATUSES,
  type PerAnswers,
  RETIREMENT_AGE_MAX,
  RETIREMENT_AGE_MIN,
  SAVING_MODES,
  type SavingMode,
} from "./simulation"

const FR_PHONE = /^(?:(?:\+|00)33|0)[1-9]\d{8}$/

/** A whole number typed in a field ("200", " 64 "), checked against a range. */
function wholeNumber(min: number, max: number, messages: { invalid: string; range: string }) {
  return z
    .union([z.string(), z.number()])
    .transform((value) => String(value).replace(/\s/g, ""))
    .pipe(z.string().regex(/^\d{1,7}$/, messages.invalid))
    .transform(Number)
    .pipe(z.number().min(min, messages.range).max(max, messages.range))
}

/* ── Steps (from the raw form strings) ───────────────────────────── */

export const perStatusStepSchema = z.object({
  status: z.enum(PER_STATUSES, { message: "Choisissez votre situation professionnelle" }),
})

export const perAgeStepSchema = z
  .object({
    age: wholeNumber(AGE_MIN, AGE_MAX, {
      invalid: "Saisissez votre âge",
      range: `L'âge va de ${AGE_MIN} à ${AGE_MAX} ans`,
    }),
    retirementAge: wholeNumber(RETIREMENT_AGE_MIN, RETIREMENT_AGE_MAX, {
      invalid: "Saisissez l'âge de départ",
      range: `Entre ${RETIREMENT_AGE_MIN} et ${RETIREMENT_AGE_MAX} ans`,
    }),
  })
  .refine((value) => value.retirementAge > value.age, {
    path: ["retirementAge"],
    message: "Doit être supérieur à votre âge",
  })

const INCOME_RANGE = `Entre 0 et ${INCOME_MAX.toLocaleString("fr-FR")} € par an`
const SPOUSE_INCOME_MISSING = "Saisissez le revenu de votre conjoint (0 s'il n'en a pas)"

export const perIncomeStepSchema = z.object({
  income: wholeNumber(0, INCOME_MAX, { invalid: "Saisissez votre revenu net imposable", range: INCOME_RANGE }),
})

export const perHouseholdStepSchema = z
  .object({
    family: z.enum(FAMILY_SITUATIONS, { message: "Choisissez votre situation familiale" }),
    children: z.enum(CHILDREN_VALUES, { message: "Indiquez le nombre d'enfants" }),
    /** "" for a single person, who is not asked. */
    spouseIncome: z.union([
      z.literal(""),
      wholeNumber(0, INCOME_MAX, { invalid: SPOUSE_INCOME_MISSING, range: INCOME_RANGE }),
    ]),
  })
  .superRefine((value, ctx) => {
    if (value.family === "couple" && value.spouseIncome === "") {
      ctx.addIssue({ code: "custom", path: ["spouseIncome"], message: SPOUSE_INCOME_MISSING })
    }
  })

const AMOUNT_MISSING = "Choisissez ou saisissez un montant"

/** The amounts are "" when their mode does not ask them; the mode then says which ones are required. */
const savingShape = {
  mode: z.enum(SAVING_MODES, { message: "Choisissez comment vous souhaitez épargner" }),
  initial: z.union([
    z.literal(""),
    wholeNumber(INITIAL_MIN, INITIAL_MAX, {
      invalid: AMOUNT_MISSING,
      range: `Entre ${INITIAL_MIN} € et ${INITIAL_MAX.toLocaleString("fr-FR")} €`,
    }),
  ]),
  monthly: z.union([
    z.literal(""),
    wholeNumber(MONTHLY_MIN, MONTHLY_MAX, {
      invalid: AMOUNT_MISSING,
      range: `Entre ${MONTHLY_MIN} € et ${MONTHLY_MAX.toLocaleString("fr-FR")} € par mois`,
    }),
  ]),
}

function checkSavingAmounts(
  value: { mode: SavingMode; initial: number | ""; monthly: number | "" },
  ctx: z.RefinementCtx,
): void {
  if (hasInitial(value.mode) && value.initial === "") {
    ctx.addIssue({ code: "custom", path: ["initial"], message: AMOUNT_MISSING })
  }
  if (hasMonthly(value.mode) && value.monthly === "") {
    ctx.addIssue({ code: "custom", path: ["monthly"], message: AMOUNT_MISSING })
  }
}

export const perSavingStepSchema = z.object(savingShape).superRefine(checkSavingAmounts)

/** One schema per screen, in the order of the screens. */
export const PER_STEP_SCHEMAS = [
  perStatusStepSchema,
  perAgeStepSchema,
  perIncomeStepSchema,
  perHouseholdStepSchema,
  perSavingStepSchema,
] as const

/** Every answer at once: what the page sends and the server checks. */
export const perAnswersSchema = z
  .object({
    ...perStatusStepSchema.shape,
    ...perAgeStepSchema.shape,
    ...perIncomeStepSchema.shape,
    ...perHouseholdStepSchema.shape,
    ...savingShape,
  })
  // The cross-field rules of the steps (the fields themselves are checked by their own schemas).
  .superRefine((value, ctx) => {
    checkSavingAmounts(value, ctx)
    if (value.retirementAge <= value.age) {
      ctx.addIssue({ code: "custom", path: ["retirementAge"], message: "Doit être supérieur à votre âge" })
    }
    if (value.family === "couple" && value.spouseIncome === "") {
      ctx.addIssue({ code: "custom", path: ["spouseIncome"], message: SPOUSE_INCOME_MISSING })
    }
  })
  .transform(
    (value): PerAnswers => ({
      ...value,
      spouseIncome: value.family === "couple" && value.spouseIncome !== "" ? value.spouseIncome : 0,
      initial: hasInitial(value.mode) && value.initial !== "" ? value.initial : 0,
      monthly: hasMonthly(value.mode) && value.monthly !== "" ? value.monthly : 0,
    }),
  )

/* ── Contact + submission ────────────────────────────────────────── */

export const perContactSchema = z.object({
  firstName: z.string().trim().min(2, "Prénom requis").max(60),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(FR_PHONE, "Numéro de téléphone invalide")),
})

export const perLeadSubmissionSchema = z.object({
  lead: perContactSchema.extend({
    consent: z.literal(true, { message: "Votre accord est nécessaire pour être recontacté" }),
  }),
  answers: perAnswersSchema,
  attribution: attributionSchema.optional(),
  journey: journeySchema.optional(),
  visitId: visitIdSchema.optional(),
  /** Honeypot: hidden from humans; a non-empty value marks a bot. */
  website: z.string().max(200).optional(),
})

export type PerLeadSubmission = z.infer<typeof perLeadSubmissionSchema>
export type PerLeadSubmissionInput = z.input<typeof perLeadSubmissionSchema>
