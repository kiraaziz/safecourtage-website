/**
 * Car insurance quote: six questions, enough to price a policy and let an advisor follow up.
 *
 *   1. Le véhicule — its plate, or its make and model.
 *   2. Code postal (kept in the generic profile).   3. Âge.   4. Ancienneté du permis.
 *   5. Bonus-malus.   6. Assuré actuellement.
 *
 * Pure data + rules, shared by the funnel (per-question validation) and the API (trust boundary).
 */

import { z } from "zod"
import type { CoverageLevel } from "@/lib/quote/products"

type Option<V extends string = string> = { readonly value: V; readonly label: string; readonly description?: string }

export const AUTO_BRANDS = [
  "Renault",
  "Peugeot",
  "Citroën",
  "Volkswagen",
  "Toyota",
  "Dacia",
  "Ford",
  "Opel",
  "Fiat",
  "BMW",
  "Mercedes",
  "Audi",
  "Nissan",
  "Kia",
  "Hyundai",
  "Skoda",
  "Seat",
  "Tesla",
] as const
/** The brands shown as cards; the rest sit in the "Autre marque" list. */
export const TOP_BRANDS = AUTO_BRANDS.slice(0, 8)

/** Best sellers per brand, offered as one-tap cards; any other model is typed. */
export const POPULAR_MODELS: Partial<Record<(typeof AUTO_BRANDS)[number], readonly string[]>> = {
  Renault: ["Clio", "Captur", "Mégane", "Twingo", "Scénic", "Austral", "Arkana", "Kadjar"],
  Peugeot: ["208", "2008", "308", "3008", "5008", "108", "508", "Partner"],
  Citroën: ["C3", "C3 Aircross", "C4", "C5 Aircross", "C1", "Berlingo", "C4 Picasso", "Ami"],
  Volkswagen: ["Polo", "Golf", "T-Roc", "Tiguan", "T-Cross", "Up!", "Passat", "ID.3"],
  Toyota: ["Yaris", "Yaris Cross", "C-HR", "Corolla", "Aygo X", "RAV4", "Auris", "Prius"],
  Dacia: ["Sandero", "Duster", "Spring", "Jogger", "Logan", "Bigster", "Lodgy", "Dokker"],
  Ford: ["Fiesta", "Puma", "Focus", "Kuga", "EcoSport", "C-Max", "Ka", "Mustang Mach-E"],
  Opel: ["Corsa", "Mokka", "Astra", "Crossland", "Grandland", "Zafira", "Meriva", "Adam"],
}

export const LICENSE_SENIORITIES = [
  { value: "moins-3", label: "Moins de 3 ans", description: "Jeune conducteur" },
  { value: "3-plus", label: "3 ans et plus" },
] as const satisfies readonly Option[]

export const BONUSES = [
  { value: "bonus-max", label: "50 %", description: "Bonus maximal (coefficient 0,50)" },
  { value: "intermediaire", label: "Bonus intermédiaire", description: "Coefficient entre 0,51 et 0,99" },
  { value: "sans-bonus", label: "Sans bonus", description: "Coefficient 1,00" },
  { value: "malus", label: "Malus", description: "Coefficient supérieur à 1,00" },
  { value: "inconnu", label: "Je ne sais pas", description: "Votre conseiller le vérifiera avec vous" },
] as const satisfies readonly Option[]

export const INSURED = [
  { value: "oui", label: "Oui" },
  { value: "non", label: "Non" },
] as const satisfies readonly Option[]

type Values<T extends readonly Option[]> = T[number]["value"]
const values = <T extends readonly Option[]>(options: T) =>
  options.map((option) => option.value) as unknown as [Values<T>, ...Values<T>[]]

export type LicenseSeniority = Values<typeof LICENSE_SENIORITIES>
export type Bonus = Values<typeof BONUSES>
export type Insured = Values<typeof INSURED>

/** Human label of an option code, for the CRM, emails and the recap. */
export function optionLabel(options: readonly Option[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value
}

/* ── Plate ─────────────────────────────────────────────────────────── */

type PlateGroup = { readonly pattern: RegExp; readonly max: number }
const LETTERS = /[A-Z]/
const DIGITS = /\d/
/** Current plates: AB-123-CD. */
const SIV_GROUPS: readonly PlateGroup[] = [
  { pattern: LETTERS, max: 2 },
  { pattern: DIGITS, max: 3 },
  { pattern: LETTERS, max: 2 },
]
/** Plates issued before 2009: 1234-AB-56. */
const FNI_GROUPS: readonly PlateGroup[] = [
  { pattern: DIGITS, max: 4 },
  { pattern: LETTERS, max: 3 },
  { pattern: DIGITS, max: 3 },
]

/**
 * Formats a plate as it is typed: upper case, dashes added between the letter and digit groups,
 * characters that cannot come next dropped. "ab123cd" → "AB-123-CD", "1234ab56" → "1234-AB-56".
 */
export function maskPlate(value: string): string {
  const raw = value.toUpperCase().replace(/[^A-Z0-9]/g, "")
  const groups = LETTERS.test(raw.charAt(0)) ? SIV_GROUPS : FNI_GROUPS
  let out = ""
  let index = 0
  let count = 0
  for (const char of raw) {
    const group = groups[index]
    const next = groups[index + 1]
    if (group && count < group.max && group.pattern.test(char)) {
      out += char
      count += 1
    } else if (next && count > 0 && next.pattern.test(char)) {
      out += `-${char}`
      index += 1
      count = 1
    }
  }
  return out
}

const PLATE = /^(?:[A-Z]{2}-?\d{3}-?[A-Z]{2}|\d{1,4}-?[A-Z]{1,3}-?\d{2,3})$/
/** A complete current plate (AB-123-CD): nothing more can be typed. */
export const isCompleteSivPlate = (value: string) => /^[A-Z]{2}-\d{3}-[A-Z]{2}$/.test(value)

/* ── Schemas ───────────────────────────────────────────────────────── */

/** Question 1: the plate, or the make and model. */
export const autoVehicleSchema = z
  .object({
    plate: z.string().trim().toUpperCase(),
    brand: z.string().trim().max(40),
    model: z.string().trim().max(60),
  })
  .superRefine((value, ctx) => {
    if (value.plate !== "") {
      if (!PLATE.test(value.plate)) {
        ctx.addIssue({ code: "custom", path: ["plate"], message: "Immatriculation invalide (ex. AB-123-CD)" })
      }
      return
    }
    if (value.brand === "" && value.model === "") {
      ctx.addIssue({ code: "custom", path: ["plate"], message: "Saisissez l'immatriculation, ou la marque et le modèle" })
      return
    }
    if (value.brand.length < 2) ctx.addIssue({ code: "custom", path: ["brand"], message: "Indiquez la marque" })
    if (value.model === "") ctx.addIssue({ code: "custom", path: ["model"], message: "Indiquez le modèle" })
  })

/** Questions 3 and 4: age and licence seniority. */
export const autoDriverSchema = z
  .object({
    age: z
      .string()
      .trim()
      .regex(/^\d{2}$/, "Indiquez votre âge")
      .refine((value) => Number(value) >= 18 && Number(value) <= 99, "Âge entre 18 et 99 ans"),
    licenseSeniority: z.enum(values(LICENSE_SENIORITIES), { message: "Choisissez une réponse" }),
  })
  .superRefine((value, ctx) => {
    // Accompanied driving gives the licence at 17 at the earliest: 3 years of licence means 20 or more.
    if (value.licenseSeniority === "3-plus" && Number(value.age) < 20) {
      ctx.addIssue({ code: "custom", path: ["licenseSeniority"], message: "À votre âge, le permis a moins de 3 ans" })
    }
  })

/** Questions 5 and 6: bonus-malus and current insurance. */
export const autoHistorySchema = z.object({
  bonus: z.enum(values(BONUSES), { message: "Choisissez une réponse" }),
  insured: z.enum(values(INSURED), { message: "Choisissez une réponse" }),
})

/** Everything the extranet needs, as sent to the API and the CRM. */
export const autoDetailsSchema = z
  .object({
    plate: z.string().trim().toUpperCase(),
    brand: z.string().trim().max(40),
    model: z.string().trim().max(60),
    age: z.string().trim(),
    licenseSeniority: z.enum(values(LICENSE_SENIORITIES)),
    ...autoHistorySchema.shape,
  })
  .superRefine((value, ctx) => {
    for (const schema of [autoVehicleSchema, autoDriverSchema]) {
      const result = schema.safeParse(value)
      if (result.success) continue
      for (const issue of result.error.issues) ctx.addIssue({ code: "custom", path: issue.path, message: issue.message })
    }
  })

export type AutoDetails = z.infer<typeof autoDetailsSchema>

/** Form state: every field a string, "" until answered. */
export type AutoForm = { [K in keyof AutoDetails]-?: string }

export const EMPTY_AUTO_FORM: AutoForm = {
  plate: "",
  brand: "",
  model: "",
  age: "",
  licenseSeniority: "",
  bonus: "",
  insured: "",
}

/* ── Mapping onto the generic quote (CRM profile fields) ───────────── */

/** Generic quote fields derived from the auto answers, so the CRM keeps one shape for every product. */
export function autoQuoteFields(auto: AutoDetails, coverageKeys: readonly string[], today: Date = new Date()) {
  const profile =
    auto.licenseSeniority === "moins-3"
      ? "jeune-conducteur"
      : auto.bonus === "malus"
        ? "malusse"
        : auto.bonus === "bonus-max"
          ? "bonus-max"
          : "experimente"
  return {
    beneficiaries: "berline",
    birthYear: String(today.getFullYear() - Number(auto.age)),
    regimeSocial: profile,
    coverageNeeds: Object.fromEntries(coverageKeys.map((key) => [key, "moyen"])) as Record<string, CoverageLevel>,
  }
}

/** The vehicle in words: its plate, else its make and model. */
export function autoVehicleText(auto: Pick<AutoForm, "plate" | "brand" | "model">): string {
  return auto.plate !== "" ? auto.plate : `${auto.brand} ${auto.model}`.trim()
}

/** Rows of readable answers, for the sales alert and the CRM notes. */
export function autoSummary(auto: AutoDetails): [string, string][] {
  return [
    [auto.plate !== "" ? "Immatriculation" : "Véhicule", autoVehicleText(auto)],
    ["Âge du conducteur", `${auto.age} ans`],
    ["Permis depuis", optionLabel(LICENSE_SENIORITIES, auto.licenseSeniority)],
    ["Bonus-malus", optionLabel(BONUSES, auto.bonus)],
    ["Assuré actuellement", optionLabel(INSURED, auto.insured)],
  ]
}
