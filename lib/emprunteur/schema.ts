/**
 * Zod schemas of the quick borrower-insurance estimator. Shared by the page (step validation, from
 * the raw form strings) and `/api/crm/loan-leads` (trust boundary): the server checks the same rules
 * and recomputes the estimate.
 */

import { z } from "zod"
import { visitIdSchema } from "@/lib/ad-visit"
import { attributionSchema } from "@/lib/attribution"
import { journeySchema } from "@/lib/journey"
import { fullContactSchema, wholeNumber } from "@/lib/lead-contact"
import {
  BORROWER_AGE_MAX,
  BORROWER_AGE_MIN,
  BORROWER_COUNTS,
  LOAN_AMOUNT_MAX,
  LOAN_AMOUNT_MIN,
  LOAN_SITUATIONS,
  LOAN_YEARS_MAX,
  LOAN_YEARS_MIN,
  type LoanAnswers,
} from "./estimate"

const AGE_RANGE = `L'âge va de ${BORROWER_AGE_MIN} à ${BORROWER_AGE_MAX} ans`
const CO_AGE_MISSING = "Saisissez l'âge du co-emprunteur"

const ageField = (invalid: string) => wholeNumber(BORROWER_AGE_MIN, BORROWER_AGE_MAX, { invalid, range: AGE_RANGE })

/* ── Steps (from the raw form strings) ───────────────────────────── */

export const loanSituationStepSchema = z.object({
  situation: z.enum(LOAN_SITUATIONS, { message: "Choisissez votre situation" }),
})

export const loanBorrowersStepSchema = z.object({
  borrowers: z.enum(BORROWER_COUNTS, { message: "Indiquez si vous empruntez seul ou à deux" }),
})

/** `borrowers` is read to know whether the co-borrower's age is asked. */
const ageShape = {
  borrowers: z.enum(BORROWER_COUNTS),
  age: ageField("Saisissez votre âge"),
  /** "" when borrowing alone, who is not asked. */
  coAge: z.union([z.literal(""), ageField(CO_AGE_MISSING)]),
}

function checkCoAge(value: { borrowers: string; coAge: number | "" }, ctx: z.RefinementCtx): void {
  if (value.borrowers === "deux" && value.coAge === "") {
    ctx.addIssue({ code: "custom", path: ["coAge"], message: CO_AGE_MISSING })
  }
}

export const loanAgeStepSchema = z.object(ageShape).superRefine(checkCoAge)

export const loanAmountStepSchema = z.object({
  amount: wholeNumber(LOAN_AMOUNT_MIN, LOAN_AMOUNT_MAX, {
    invalid: "Saisissez le montant",
    range: `Entre ${LOAN_AMOUNT_MIN.toLocaleString("fr-FR")} € et ${LOAN_AMOUNT_MAX.toLocaleString("fr-FR")} €`,
  }),
})

export const loanYearsStepSchema = z.object({
  years: wholeNumber(LOAN_YEARS_MIN, LOAN_YEARS_MAX, {
    invalid: "Saisissez la durée",
    range: `Entre ${LOAN_YEARS_MIN} et ${LOAN_YEARS_MAX} ans`,
  }),
})

/** One schema per screen, in the order of the screens. */
export const LOAN_STEP_SCHEMAS = [
  loanSituationStepSchema,
  loanBorrowersStepSchema,
  loanAgeStepSchema,
  loanAmountStepSchema,
  loanYearsStepSchema,
] as const

/** Every answer at once: what the page sends and the server checks. */
export const loanAnswersSchema = z
  .object({
    ...loanSituationStepSchema.shape,
    ...ageShape,
    ...loanAmountStepSchema.shape,
    ...loanYearsStepSchema.shape,
  })
  .superRefine(checkCoAge)
  .transform(
    (value): LoanAnswers => ({
      ...value,
      coAge: value.borrowers === "deux" && value.coAge !== "" ? value.coAge : 0,
    }),
  )

/* ── Contact + submission ────────────────────────────────────────── */

export const loanLeadSubmissionSchema = z.object({
  lead: fullContactSchema.extend({
    consent: z.literal(true, { message: "Votre accord est nécessaire pour être recontacté" }),
  }),
  answers: loanAnswersSchema,
  attribution: attributionSchema.optional(),
  journey: journeySchema.optional(),
  visitId: visitIdSchema.optional(),
  /** Honeypot: hidden from humans; a non-empty value marks a bot. */
  website: z.string().max(200).optional(),
})

export type LoanLeadSubmission = z.infer<typeof loanLeadSubmissionSchema>
