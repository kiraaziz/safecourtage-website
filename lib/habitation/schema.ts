/**
 * Zod schemas of the quick home-insurance estimator. Shared by the page (step validation, from the
 * raw form strings) and `/api/crm/home-leads` (trust boundary): the server checks the same rules and
 * recomputes the estimate.
 */

import { z } from "zod"
import { visitIdSchema } from "@/lib/ad-visit"
import { attributionSchema } from "@/lib/attribution"
import { journeySchema } from "@/lib/journey"
import { fullContactSchema, wholeNumber } from "@/lib/lead-contact"
import { HOME_STATUSES, HOME_SURFACE_MAX, HOME_SURFACE_MIN, HOME_TYPES, HOME_USAGES, type HomeAnswers, usagesFor } from "./estimate"

/** Metropolitan France (01–95, 2A/2B written 20xxx) and overseas (971–976). */
const FR_POSTAL_CODE = /^(?:0[1-9]|[1-8]\d|9[0-5]|97[1-6])\d{3}$|^20\d{3}$/

/* ── Steps (from the raw form strings) ───────────────────────────── */

export const homeTypeStepSchema = z.object({
  homeType: z.enum(HOME_TYPES, { message: "Choisissez le type de logement" }),
})

export const homeStatusStepSchema = z.object({
  status: z.enum(HOME_STATUSES, { message: "Choisissez votre statut" }),
})

/** `status` is read to check the usage belongs to it (a landlord's home is rented or vacant). */
const usageShape = {
  status: z.enum(HOME_STATUSES),
  usage: z.enum(HOME_USAGES, { message: "Choisissez l'usage du logement" }),
}

function checkUsage(value: { status: (typeof HOME_STATUSES)[number]; usage: (typeof HOME_USAGES)[number] }, ctx: z.RefinementCtx) {
  if (!usagesFor(value.status).includes(value.usage)) {
    ctx.addIssue({ code: "custom", path: ["usage"], message: "Choisissez l'usage du logement" })
  }
}

export const homeUsageStepSchema = z.object(usageShape).superRefine(checkUsage)

export const homeSurfaceStepSchema = z.object({
  surface: wholeNumber(HOME_SURFACE_MIN, HOME_SURFACE_MAX, {
    invalid: "Saisissez la surface",
    range: `Entre ${HOME_SURFACE_MIN} et ${HOME_SURFACE_MAX} m²`,
  }),
})

export const homePlaceStepSchema = z.object({
  postalCode: z.string().trim().regex(FR_POSTAL_CODE, "Code postal invalide"),
  city: z.string().trim().max(80).default(""),
})

/** One schema per screen, in the order of the screens. */
export const HOME_STEP_SCHEMAS = [
  homeTypeStepSchema,
  homeStatusStepSchema,
  homeUsageStepSchema,
  homeSurfaceStepSchema,
  homePlaceStepSchema,
] as const

/** Every answer at once: what the page sends and the server checks. */
export const homeAnswersSchema = z
  .object({
    ...homeTypeStepSchema.shape,
    ...usageShape,
    ...homeSurfaceStepSchema.shape,
    ...homePlaceStepSchema.shape,
  })
  .superRefine(checkUsage)
  .transform((value): HomeAnswers => value)

/* ── Contact + submission ────────────────────────────────────────── */

export const homeLeadSubmissionSchema = z.object({
  lead: fullContactSchema.extend({
    consent: z.literal(true, { message: "Votre accord est nécessaire pour être recontacté" }),
  }),
  answers: homeAnswersSchema,
  attribution: attributionSchema.optional(),
  journey: journeySchema.optional(),
  visitId: visitIdSchema.optional(),
  /** Honeypot: hidden from humans; a non-empty value marks a bot. */
  website: z.string().max(200).optional(),
})

export type HomeLeadSubmission = z.infer<typeof homeLeadSubmissionSchema>
