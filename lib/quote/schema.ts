/**
 * Zod schemas for the quote funnel. Shared by the client (per-step validation)
 * and the `/api/crm/leads` route handler (trust boundary).
 */

import { z } from "zod"
import { visitIdSchema } from "@/lib/ad-visit"
import { attributionSchema } from "@/lib/attribution"
import { OFFER_IDS } from "@/lib/fake-comparator"
import { journeySchema } from "@/lib/journey"
import { autoDetailsSchema } from "@/lib/quote/auto"
import { COVERAGE_LEVELS, INSURANCE_TYPES, type InsuranceType, PRODUCTS, requiresSpouse } from "@/lib/quote/products"

export const CIVILITIES = ["M.", "Mme"] as const

export const CALLBACK_SLOTS = [
  { value: "des-que-possible", label: "Dès que possible" },
  { value: "matin", label: "Matin (9h – 12h)" },
  { value: "midi", label: "Midi (12h – 14h)" },
  { value: "apres-midi", label: "Après-midi (14h – 18h)" },
  { value: "soir", label: "Fin de journée (18h – 20h)" },
] as const
const CALLBACK_VALUES = ["des-que-possible", "matin", "midi", "apres-midi", "soir"] as const
export type CallbackSlot = (typeof CALLBACK_VALUES)[number]

const FR_PHONE = /^(?:(?:\+|00)33|0)[1-9]\d{8}$/
const POSTAL_CODE = /^(?:0[1-9]|[1-8]\d|9[0-8])\d{3}$/

const MIN_BIRTH_YEAR = 1920

function maxBirthYear(): number {
  return new Date().getFullYear() - 16
}

const birthYear = z
  .string()
  .trim()
  .regex(/^\d{4}$/, "Saisissez une année sur 4 chiffres")
  .refine((value) => {
    const year = Number(value)
    return year >= MIN_BIRTH_YEAR && year <= maxBirthYear()
  }, "Année de naissance invalide")

/* ── Step-level schemas ──────────────────────────────────────────── */

export const subjectStepSchema = z
  .object({
    insuranceType: z.enum(INSURANCE_TYPES),
    beneficiaries: z.string().min(1, "Faites un choix pour continuer"),
  })
  .superRefine((value, ctx) => {
    const allowed = PRODUCTS[value.insuranceType].subject.options.map((option) => option.value)
    if (!allowed.includes(value.beneficiaries)) {
      ctx.addIssue({ code: "custom", path: ["beneficiaries"], message: "Faites un choix pour continuer" })
    }
  })

export const profileStepSchema = z.object({
  birthYear,
  spouseBirthYear: z.union([birthYear, z.literal("")]).optional(),
  childrenBirthYears: z.array(z.string()).optional(),
  regimeSocial: z.string().min(1, "Sélectionnez une option"),
  postalCode: z.string().trim().regex(POSTAL_CODE, "Code postal invalide (5 chiffres)"),
})

export const coverageNeedsSchema = z.record(z.string(), z.enum(COVERAGE_LEVELS))

export const contactStepSchema = z.object({
  civility: z.enum(CIVILITIES, { message: "Sélectionnez une civilité" }),
  firstName: z.string().trim().min(2, "Prénom requis").max(60),
  lastName: z.string().trim().min(2, "Nom requis").max(60),
  email: z.email("Adresse email invalide").max(120),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(FR_PHONE, "Numéro de téléphone invalide")),
  preferredCallback: z.enum(CALLBACK_VALUES, { message: "Choisissez un créneau" }),
  /** Optional free text for the adviser ("" when left empty). */
  comment: z.string().trim().max(1000, "1000 caractères maximum").default(""),
  consent: z.literal(true, { message: "Votre accord est nécessaire pour être recontacté" }),
})

/* ── Cross-field rules that depend on the product ────────────────── */

type ProfileForRefine = { regimeSocial: string; spouseBirthYear?: string | undefined }

export function refineProfileForProduct(
  insuranceType: InsuranceType,
  beneficiaries: string,
  profile: ProfileForRefine,
  ctx: z.RefinementCtx,
  pathPrefix: (string | number)[] = [],
): void {
  const product = PRODUCTS[insuranceType]
  if (!product.situation.options.some((option) => option.value === profile.regimeSocial)) {
    ctx.addIssue({ code: "custom", path: [...pathPrefix, "regimeSocial"], message: "Sélectionnez une option" })
  }
  if (requiresSpouse(insuranceType, beneficiaries) && !profile.spouseBirthYear) {
    ctx.addIssue({
      code: "custom",
      path: [...pathPrefix, "spouseBirthYear"],
      message: "Année de naissance du conjoint requise",
    })
  }
}

export function refineCoverageForProduct(
  insuranceType: InsuranceType,
  coverageNeeds: Record<string, string>,
  ctx: z.RefinementCtx,
  path: (string | number)[],
): void {
  const expected = PRODUCTS[insuranceType].coverage.map((category) => category.key)
  const received = Object.keys(coverageNeeds)
  const matches = expected.length === received.length && expected.every((key) => key in coverageNeeds)
  if (!matches) {
    ctx.addIssue({ code: "custom", path, message: "Besoins de couverture incomplets" })
  }
}

/* ── Full submission (client → /api/crm/leads) ───────────────────── */

/** What the visitor asked for on the results: a callback in a time slot, or the quote by email. */
export const followUpSchema = z.discriminatedUnion("channel", [
  z.object({
    channel: z.literal("callback"),
    /** Time slot picked on the results page. */
    callbackSlot: z.enum(CALLBACK_VALUES, { message: "Choisissez une tranche horaire" }),
  }),
  z.object({ channel: z.literal("email") }),
])
export type FollowUp = z.infer<typeof followUpSchema>

export const leadSubmissionBaseSchema = z.object({
    lead: contactStepSchema.extend({
      postalCode: profileStepSchema.shape.postalCode,
    }),
    quoteRequest: z.object({
      insuranceType: z.enum(INSURANCE_TYPES),
      beneficiaries: z.string().min(1),
      profile: profileStepSchema.pick({ birthYear: true, spouseBirthYear: true, childrenBirthYears: true, regimeSocial: true }),
      coverageNeeds: coverageNeedsSchema,
      /** Optional add-ons ticked on the needs step (e.g. médecine douce). */
      extras: z.array(z.string().max(40)).max(10).optional(),
      /** Car quotes only: the details an insurer extranet needs to price the policy. */
      auto: autoDetailsSchema.optional(),
    }),
    /** Absent on the first submission (lead captured before results are shown). */
    selectedPlanId: z.enum(OFFER_IDS).optional(),
    /** Sent with `selectedPlanId`: callback day or quote by email. */
    followUp: followUpSchema.optional(),
    /** Reference returned by the first submission; resent when a plan is chosen so the CRM can upsert. */
    reference: z
      .string()
      .regex(/^SC-[A-Z0-9]{4,12}-[A-Z0-9]{4}$/)
      .optional(),
    /** Where the visitor came from (Google Ads click id, UTM tags…), captured in the browser. */
    attribution: attributionSchema.optional(),
    /** Which funnel was used and how the visitor went through it. */
    journey: journeySchema.optional(),
    /** Ad visit this lead came from (landing pages only): joins the lead to its click-fraud monitoring. */
    visitId: visitIdSchema.optional(),
    /** Honeypot: hidden from humans; a non-empty value marks a bot. */
    website: z.string().max(200).optional(),
  })

export const leadSubmissionSchema = leadSubmissionBaseSchema
  .superRefine((value, ctx) => {
    const { insuranceType, beneficiaries, profile, coverageNeeds } = value.quoteRequest
    const subject = subjectStepSchema.safeParse({ insuranceType, beneficiaries })
    if (!subject.success) {
      ctx.addIssue({ code: "custom", path: ["quoteRequest", "beneficiaries"], message: "Choix invalide" })
    }
    refineProfileForProduct(insuranceType, beneficiaries, profile, ctx, ["quoteRequest", "profile"])
    refineCoverageForProduct(insuranceType, coverageNeeds, ctx, ["quoteRequest", "coverageNeeds"])
    const allowedExtras = new Set((PRODUCTS[insuranceType].extras ?? []).map((extra) => extra.key))
    if (value.quoteRequest.extras?.some((key) => !allowedExtras.has(key))) {
      ctx.addIssue({ code: "custom", path: ["quoteRequest", "extras"], message: "Option invalide" })
    }
    if ((insuranceType === "auto") !== Boolean(value.quoteRequest.auto)) {
      ctx.addIssue({ code: "custom", path: ["quoteRequest", "auto"], message: "Informations du véhicule manquantes" })
    }
  })

export type LeadSubmission = z.infer<typeof leadSubmissionSchema>
export type LeadSubmissionInput = z.input<typeof leadSubmissionSchema>
export type LeadPayloadInput = Omit<
  LeadSubmissionInput,
  "selectedPlanId" | "followUp" | "reference" | "website" | "attribution" | "journey" | "visitId"
>

/* ── API response contract ───────────────────────────────────────── */

export type LeadApiResponse =
  /** `emailSent` answers a quote-by-email request: false when the email could not be sent. */
  | { status: "success"; reference: string; emailSent?: boolean }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> }
