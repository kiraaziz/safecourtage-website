/**
 * Car insurance quote ("tarificateur rapide"): 10 required answers, enough to price a policy,
 * plus optional details that help the advisor. Pure data + rules, shared by the funnel
 * (per-question validation) and the API (trust boundary).
 *
 * Driver: birth date, licence date, bonus-malus coefficient (CRM), insurance situation.
 * Vehicle: make, model, first registration year, fiscal power (CV), energy. Usage.
 * Optional: plate, yearly mileage, overnight parking, number of drivers, desired start date.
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

export const ENERGIES = [
  { value: "essence", label: "Essence" },
  { value: "diesel", label: "Diesel" },
  { value: "hybride", label: "Hybride" },
  { value: "electrique", label: "Électrique" },
] as const satisfies readonly Option[]

/** Most common fiscal powers, as one-tap cards; any other value is typed. */
export const COMMON_POWERS = [
  { value: "4", label: "4 CV" },
  { value: "5", label: "5 CV" },
  { value: "6", label: "6 CV" },
  { value: "7", label: "7 CV" },
] as const satisfies readonly Option[]

/** Shortcuts for the bonus-malus coefficient; any other value is typed. */
export const COMMON_CRMS = [
  { value: "0,50", label: "0,50", description: "Bonus maximal" },
  { value: "1,00", label: "1,00", description: "Nouveau conducteur" },
] as const satisfies readonly Option[]

export const INSURANCE_STATUSES = [
  { value: "assure", label: "Assuré actuellement" },
  { value: "non-assure", label: "Non assuré actuellement" },
  { value: "premier-contrat", label: "Premier contrat" },
] as const satisfies readonly Option[]

export const USAGES = [
  { value: "prive", label: "Privé", description: "Loisirs, courses, vacances" },
  { value: "prive-trajet", label: "Privé + trajet travail", description: "Domicile – travail inclus" },
  { value: "professionnel", label: "Professionnel", description: "Déplacements pour votre métier" },
] as const satisfies readonly Option[]

export const MILEAGES = [
  { value: "0-5000", label: "< 5 000 km" },
  { value: "5000-10000", label: "5 à 10 000 km" },
  { value: "10000-15000", label: "10 à 15 000 km" },
  { value: "15000-20000", label: "15 à 20 000 km" },
  { value: "20000+", label: "> 20 000 km" },
] as const satisfies readonly Option[]

export const PARKINGS = [
  { value: "garage", label: "Garage fermé" },
  { value: "parking-prive", label: "Parking privé" },
  { value: "rue", label: "Dans la rue" },
] as const satisfies readonly Option[]

export const DRIVER_COUNTS = [
  { value: "1", label: "1 conducteur" },
  { value: "2", label: "2 conducteurs" },
  { value: "3+", label: "3 ou plus" },
] as const satisfies readonly Option[]

type Values<T extends readonly Option[]> = T[number]["value"]
const values = <T extends readonly Option[]>(options: T) =>
  options.map((option) => option.value) as unknown as [Values<T>, ...Values<T>[]]

export type Energy = Values<typeof ENERGIES>
export type InsuranceStatus = Values<typeof INSURANCE_STATUSES>
export type Usage = Values<typeof USAGES>

/** Human label of an option code, for the CRM, emails and the recap. */
export function optionLabel(options: readonly Option[], value: string): string {
  return options.find((option) => option.value === value)?.label ?? value
}

/* ── Dates (typed by the visitor as JJ/MM/AAAA or MM/AAAA) ─────────── */

const FULL_DATE = /^(\d{2})\/(\d{2})\/(\d{4})$/
const MONTH_DATE = /^(\d{2})\/(\d{4})$/

/** Inserts the slashes while the visitor types digits: "01021985" → "01/02/1985". */
export function maskDate(value: string, withDay: boolean): string {
  const digits = value.replace(/\D/g, "").slice(0, withDay ? 8 : 6)
  const parts = withDay ? [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)] : [digits.slice(0, 2), digits.slice(2)]
  return parts.filter(Boolean).join("/")
}

/** A real calendar date, or null. Month dates count as the 1st of the month. */
export function parseFrenchDate(value: string): Date | null {
  const full = FULL_DATE.exec(value)
  const month = MONTH_DATE.exec(value)
  const [day, mon, year] = full ? [Number(full[1]), Number(full[2]), Number(full[3])] : month ? [1, Number(month[1]), Number(month[2])] : []
  if (day === undefined || mon === undefined || year === undefined) return null
  const date = new Date(year, mon - 1, day)
  return date.getFullYear() === year && date.getMonth() === mon - 1 && date.getDate() === day ? date : null
}

/** Whole years from `from` to `to` (age, licence seniority): 0 until the first anniversary. */
export function yearsBetween(from: Date, to: Date): number {
  const years = to.getFullYear() - from.getFullYear()
  const beforeAnniversary = to.getMonth() < from.getMonth() || (to.getMonth() === from.getMonth() && to.getDate() < from.getDate())
  return beforeAnniversary ? years - 1 : years
}

const startOfToday = () => {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

/* ── Bonus-malus coefficient ("0,85") ──────────────────────────────── */

/** Inserts the comma while the visitor types digits: "085" → "0,85", "1" → "1", "125" → "1,25". */
export function maskCrm(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 3)
  return digits.length > 1 ? `${digits[0]},${digits.slice(1)}` : digits
}

/** The coefficient as a number ("0,85" → 0.85), or null when not a valid French CRM (0,50 to 3,50). */
export function parseCrm(value: string): number | null {
  if (!/^\d(?:[.,]\d{1,2})?$/.test(value.trim())) return null
  const crm = Number(value.trim().replace(",", "."))
  return crm >= 0.5 && crm <= 3.5 ? crm : null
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

/* ── Schemas ───────────────────────────────────────────────────────── */

const birthDate = z
  .string()
  .trim()
  .regex(FULL_DATE, "Format JJ/MM/AAAA")
  .refine((value) => {
    const date = parseFrenchDate(value)
    if (!date || date > new Date()) return false
    const age = yearsBetween(date, new Date())
    return age >= 18 && age <= 99
  }, "Date de naissance invalide (18 ans minimum)")

const licenseDate = z
  .string()
  .trim()
  .regex(MONTH_DATE, "Format MM/AAAA")
  .refine((value) => {
    const date = parseFrenchDate(value)
    return date !== null && date <= new Date() && date.getFullYear() >= 1940
  }, "Date d'obtention du permis invalide")

const currentYear = () => new Date().getFullYear()

/** An optional answer: "" when skipped. */
const optionalEnum = <T extends readonly Option[]>(options: T) => z.union([z.literal(""), z.enum(values(options))]).optional()

export const autoVehicleSchema = z.object({
  brand: z.string().trim().min(2, "Choisissez la marque").max(40),
  model: z.string().trim().min(1, "Indiquez le modèle").max(60),
  energy: z.enum(values(ENERGIES), { message: "Choisissez une énergie" }),
  firstRegistrationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Année sur 4 chiffres")
    .refine((value) => Number(value) >= 1950 && Number(value) <= currentYear() + 1, "Année invalide"),
  fiscalPower: z
    .string()
    .trim()
    .regex(/^\d{1,2}$/, "Indiquez la puissance en chevaux fiscaux")
    .refine((value) => Number(value) >= 1 && Number(value) <= 50, "Puissance fiscale invalide (1 à 50 CV)"),
})

export const autoDriverSchema = z
  .object({
    birthDate,
    licenseDate,
    crm: z
      .string()
      .trim()
      .refine((value) => parseCrm(value) !== null, "Coefficient entre 0,50 et 3,50 (ex. 0,85)"),
    insuranceStatus: z.enum(values(INSURANCE_STATUSES), { message: "Choisissez votre situation" }),
  })
  .superRefine((value, ctx) => {
    const birth = parseFrenchDate(value.birthDate)
    const license = parseFrenchDate(value.licenseDate)
    if (birth && license && yearsBetween(birth, license) < 17) {
      ctx.addIssue({ code: "custom", path: ["licenseDate"], message: "Le permis s'obtient à partir de 17 ans" })
    }
  })

export const autoUsageSchema = z.object({
  usage: z.enum(values(USAGES), { message: "Choisissez un usage" }),
})

/** "Informations complémentaires": all optional, checked only when filled in. */
export const autoExtrasSchema = z.object({
  plate: z
    .string()
    .trim()
    .toUpperCase()
    .refine((value) => value === "" || PLATE.test(value), "Immatriculation invalide (ex. AB-123-CD)")
    .optional(),
  mileage: optionalEnum(MILEAGES),
  parking: optionalEnum(PARKINGS),
  driverCount: optionalEnum(DRIVER_COUNTS),
  startDate: z
    .string()
    .trim()
    .refine((value) => {
      if (value === "") return true
      const date = parseFrenchDate(value)
      if (!FULL_DATE.test(value) || !date) return false
      const limit = startOfToday()
      limit.setFullYear(limit.getFullYear() + 1)
      return date >= startOfToday() && date <= limit
    }, "Date d'effet entre aujourd'hui et dans 12 mois (JJ/MM/AAAA)")
    .optional(),
})

/** Everything the extranet needs, as sent to the API and the CRM. */
export const autoDetailsSchema = z
  .object({
    ...autoVehicleSchema.shape,
    birthDate: z.string(),
    licenseDate: z.string(),
    crm: z.string(),
    insuranceStatus: z.enum(values(INSURANCE_STATUSES)),
    ...autoUsageSchema.shape,
    ...autoExtrasSchema.shape,
  })
  .superRefine((value, ctx) => {
    const result = autoDriverSchema.safeParse(value)
    if (!result.success) {
      for (const issue of result.error.issues) ctx.addIssue({ code: "custom", path: issue.path, message: issue.message })
    }
  })

export type AutoDetails = z.infer<typeof autoDetailsSchema>

/** Form state: every field a string, "" until answered. */
export type AutoForm = { [K in keyof AutoDetails]-?: string }

export const EMPTY_AUTO_FORM: AutoForm = {
  brand: "",
  model: "",
  energy: "",
  firstRegistrationYear: "",
  fiscalPower: "",
  birthDate: "",
  licenseDate: "",
  crm: "",
  insuranceStatus: "",
  usage: "",
  plate: "",
  mileage: "",
  parking: "",
  driverCount: "",
  startDate: "",
}

/* ── Mapping onto the generic quote (CRM profile fields) ───────────── */

/** Generic quote fields derived from the auto answers, so the CRM keeps one shape for every product. */
export function autoQuoteFields(auto: AutoDetails, coverageKeys: readonly string[], today: Date = new Date()) {
  const birth = parseFrenchDate(auto.birthDate)
  const license = parseFrenchDate(auto.licenseDate)
  const yearsOfLicense = license ? yearsBetween(license, today) : 0
  const crm = parseCrm(auto.crm) ?? 1
  const profile = yearsOfLicense < 3 ? "jeune-conducteur" : crm > 1 ? "malusse" : crm <= 0.5 ? "bonus-max" : "experimente"
  return {
    beneficiaries: auto.energy === "electrique" || auto.energy === "hybride" ? "electrique" : "berline",
    birthYear: birth ? String(birth.getFullYear()) : "",
    regimeSocial: profile,
    coverageNeeds: Object.fromEntries(coverageKeys.map((key) => [key, "moyen"])) as Record<string, CoverageLevel>,
  }
}

const orNotGiven = (value: string | undefined, label?: string) => (value ? (label ?? value) : "Non renseigné")

/** Rows of readable answers, for the sales alert and the CRM notes. */
export function autoSummary(auto: AutoDetails): [string, string][] {
  return [
    [
      "Véhicule",
      `${auto.brand} ${auto.model} · ${optionLabel(ENERGIES, auto.energy)} · ${auto.firstRegistrationYear} · ${auto.fiscalPower} CV`,
    ],
    ["Conducteur principal", `Né(e) le ${auto.birthDate} · permis B depuis ${auto.licenseDate}`],
    ["Bonus-malus (CRM)", auto.crm.replace(".", ",")],
    ["Situation d'assurance", optionLabel(INSURANCE_STATUSES, auto.insuranceStatus)],
    ["Usage", optionLabel(USAGES, auto.usage)],
    ["Immatriculation", orNotGiven(auto.plate)],
    ["Kilométrage annuel", orNotGiven(auto.mileage, auto.mileage && optionLabel(MILEAGES, auto.mileage))],
    ["Stationnement la nuit", orNotGiven(auto.parking, auto.parking && optionLabel(PARKINGS, auto.parking))],
    ["Nombre de conducteurs", orNotGiven(auto.driverCount, auto.driverCount && optionLabel(DRIVER_COUNTS, auto.driverCount))],
    ["Date d'effet souhaitée", orNotGiven(auto.startDate)],
  ]
}
