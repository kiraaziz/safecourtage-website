/**
 * Car insurance quote: the minimum an insurer extranet (tarificateur) needs to price a policy.
 * Pure data + rules, shared by the funnel (per-question validation) and the API (trust boundary).
 *
 * Vehicle: make, model, fuel, first registration year (plate optional: extranets look it up),
 * financing, use, mileage, overnight parking. Driver: birth date, licence date, bonus-malus,
 * insurance history and claims over 36 months, secondary driver. Then the cover wanted.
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
  { value: "gpl", label: "GPL / Éthanol" },
] as const satisfies readonly Option[]

export const FINANCINGS = [
  { value: "comptant", label: "Comptant" },
  { value: "credit", label: "Crédit" },
  { value: "loa-lld", label: "LOA / LLD (location)" },
] as const satisfies readonly Option[]

export const USAGES = [
  { value: "prive", label: "Privé uniquement", description: "Loisirs, courses, vacances" },
  { value: "prive-trajet", label: "Privé + trajet travail", description: "Domicile – travail inclus" },
  { value: "professionnel", label: "Professionnel", description: "Déplacements pour votre métier" },
] as const satisfies readonly Option[]

export const MILEAGES = [
  { value: "0-5000", label: "Moins de 5 000 km" },
  { value: "5000-10000", label: "5 000 à 10 000 km" },
  { value: "10000-15000", label: "10 000 à 15 000 km" },
  { value: "15000-20000", label: "15 000 à 20 000 km" },
  { value: "20000+", label: "Plus de 20 000 km" },
] as const satisfies readonly Option[]

export const PARKINGS = [
  { value: "garage", label: "Garage fermé" },
  { value: "parking-prive", label: "Parking privé" },
  { value: "rue", label: "Dans la rue" },
] as const satisfies readonly Option[]

export const BONUSES = [
  { value: "050", label: "0,50 (bonus maximal)" },
  { value: "051-075", label: "Entre 0,51 et 0,75" },
  { value: "076-099", label: "Entre 0,76 et 0,99" },
  { value: "100", label: "1,00 (sans bonus)" },
  { value: "malus", label: "Plus de 1,00 (malus)" },
  { value: "inconnu", label: "Je ne sais pas" },
] as const satisfies readonly Option[]

export const INSURED_HISTORY = [
  { value: "36", label: "Oui, sans interruption" },
  { value: "12-35", label: "Oui, en partie" },
  { value: "0-11", label: "Moins d'un an" },
  { value: "jamais", label: "Jamais assuré" },
] as const satisfies readonly Option[]

export const CLAIMS = [
  { value: "0", label: "Aucun" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3+", label: "3 ou plus" },
] as const satisfies readonly Option[]

export const TERMINATIONS = [
  { value: "non", label: "Non" },
  { value: "non-paiement", label: "Oui, pour non-paiement" },
  { value: "sinistres", label: "Oui, pour sinistres" },
  { value: "autre", label: "Oui, pour un autre motif" },
] as const satisfies readonly Option[]

export const YES_NO = [
  { value: "non", label: "Non" },
  { value: "oui", label: "Oui" },
] as const satisfies readonly Option[]

export const FORMULAS = [
  { value: "tiers", label: "Au tiers", description: "Responsabilité civile, défense, assistance" },
  { value: "intermediaire", label: "Tiers +", description: "Tiers + vol, incendie, bris de glace" },
  { value: "tous-risques", label: "Tous risques", description: "Vos propres dommages, même responsable" },
] as const satisfies readonly Option[]

type Values<T extends readonly Option[]> = T[number]["value"]
const values = <T extends readonly Option[]>(options: T) =>
  options.map((option) => option.value) as unknown as [Values<T>, ...Values<T>[]]

export type Formula = Values<typeof FORMULAS>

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

function yearsBetween(from: Date, to: Date): number {
  const years = to.getFullYear() - from.getFullYear()
  const beforeAnniversary = to.getMonth() < from.getMonth() || (to.getMonth() === from.getMonth() && to.getDate() < from.getDate())
  return beforeAnniversary ? years - 1 : years
}

/* ── Schemas ───────────────────────────────────────────────────────── */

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

function birthDate(label: string) {
  return z
    .string()
    .trim()
    .regex(FULL_DATE, `${label} : format JJ/MM/AAAA`)
    .refine((value) => {
      const date = parseFrenchDate(value)
      if (!date) return false
      const age = yearsBetween(date, new Date())
      return age >= 18 && age <= 99
    }, `${label} invalide (18 ans minimum)`)
}

const licenseDate = z
  .string()
  .trim()
  .regex(MONTH_DATE, "Format MM/AAAA")
  .refine((value) => {
    const date = parseFrenchDate(value)
    return date !== null && date <= new Date() && date.getFullYear() >= 1940
  }, "Date d'obtention du permis invalide")

const currentYear = () => new Date().getFullYear()

export const autoVehicleSchema = z.object({
  brand: z.string().trim().min(2, "Choisissez la marque").max(40),
  model: z.string().trim().min(1, "Indiquez le modèle").max(60),
  energy: z.enum(values(ENERGIES), { message: "Choisissez une énergie" }),
  firstRegistrationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Année sur 4 chiffres")
    .refine((value) => Number(value) >= 1950 && Number(value) <= currentYear() + 1, "Année invalide"),
  /** Optional: extranets fill make, model and version from it. */
  plate: z
    .string()
    .trim()
    .toUpperCase()
    .refine((value) => value === "" || PLATE.test(value), "Immatriculation invalide (ex. AB-123-CD)")
    .optional(),
})

export const autoUsageSchema = z.object({
  financing: z.enum(values(FINANCINGS), { message: "Choisissez un mode de financement" }),
  usage: z.enum(values(USAGES), { message: "Choisissez un usage" }),
  mileage: z.enum(values(MILEAGES), { message: "Choisissez un kilométrage" }),
  parking: z.enum(values(PARKINGS), { message: "Choisissez un lieu de stationnement" }),
})

export const autoDriverSchema = z
  .object({
    birthDate: birthDate("Date de naissance"),
    licenseDate,
  })
  .superRefine((value, ctx) => {
    const birth = parseFrenchDate(value.birthDate)
    const license = parseFrenchDate(value.licenseDate)
    if (birth && license && yearsBetween(birth, license) < 17) {
      ctx.addIssue({ code: "custom", path: ["licenseDate"], message: "Le permis s'obtient à partir de 17 ans" })
    }
  })

export const autoHistorySchema = z.object({
  bonus: z.enum(values(BONUSES), { message: "Choisissez votre coefficient" }),
  insuredHistory: z.enum(values(INSURED_HISTORY), { message: "Faites un choix" }),
  claims: z.enum(values(CLAIMS), { message: "Faites un choix" }),
  termination: z.enum(values(TERMINATIONS), { message: "Faites un choix" }),
  licenseIssue: z.enum(values(YES_NO), { message: "Faites un choix" }),
})

export const autoSecondarySchema = z
  .object({
    secondaryDriver: z.enum(values(YES_NO), { message: "Faites un choix" }),
    secondaryBirthDate: z.string().trim().optional(),
    secondaryLicenseDate: z.string().trim().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.secondaryDriver !== "oui") return
    const birth = birthDate("Date de naissance").safeParse(value.secondaryBirthDate ?? "")
    if (!birth.success) {
      ctx.addIssue({ code: "custom", path: ["secondaryBirthDate"], message: birth.error.issues[0]?.message ?? "Date invalide" })
    }
    const license = licenseDate.safeParse(value.secondaryLicenseDate ?? "")
    if (!license.success) {
      ctx.addIssue({ code: "custom", path: ["secondaryLicenseDate"], message: license.error.issues[0]?.message ?? "Date invalide" })
    }
  })

export const autoFormulaSchema = z.object({
  formula: z.enum(values(FORMULAS), { message: "Choisissez une formule" }),
})

/** Everything the extranet needs, as sent to the API and the CRM. */
export const autoDetailsSchema = z
  .object({
    ...autoVehicleSchema.shape,
    ...autoUsageSchema.shape,
    birthDate: z.string(),
    licenseDate: z.string(),
    ...autoHistorySchema.shape,
    secondaryDriver: z.enum(values(YES_NO)),
    secondaryBirthDate: z.string().trim().optional(),
    secondaryLicenseDate: z.string().trim().optional(),
    ...autoFormulaSchema.shape,
  })
  .superRefine((value, ctx) => {
    for (const schema of [autoDriverSchema, autoSecondarySchema]) {
      const result = schema.safeParse(value)
      if (!result.success) {
        for (const issue of result.error.issues) ctx.addIssue({ code: "custom", path: issue.path, message: issue.message })
      }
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
  plate: "",
  financing: "",
  usage: "",
  mileage: "",
  parking: "",
  birthDate: "",
  licenseDate: "",
  bonus: "",
  insuredHistory: "",
  claims: "",
  termination: "",
  licenseIssue: "",
  secondaryDriver: "",
  secondaryBirthDate: "",
  secondaryLicenseDate: "",
  formula: "",
}

/* ── Mapping onto the generic quote (simulated offers, CRM summary) ── */

const FORMULA_LEVEL: Record<Formula, CoverageLevel> = { tiers: "eco", intermediaire: "moyen", "tous-risques": "max" }

/** Generic quote fields derived from the auto answers, so the offers and the CRM keep one shape. */
export function autoQuoteFields(auto: AutoDetails, coverageKeys: readonly string[]) {
  const birth = parseFrenchDate(auto.birthDate)
  const license = parseFrenchDate(auto.licenseDate)
  const yearsOfLicense = license ? yearsBetween(license, new Date()) : 0
  const profile =
    yearsOfLicense < 3
      ? "jeune-conducteur"
      : auto.bonus === "malus"
        ? "malusse"
        : auto.bonus === "050"
          ? "bonus-max"
          : "experimente"
  const level = FORMULA_LEVEL[auto.formula]
  return {
    beneficiaries: auto.energy === "electrique" || auto.energy === "hybride" ? "electrique" : "berline",
    birthYear: birth ? String(birth.getFullYear()) : "",
    regimeSocial: profile,
    coverageNeeds: Object.fromEntries(coverageKeys.map((key) => [key, level])) as Record<string, CoverageLevel>,
  }
}

/** Rows of readable answers, for the sales alert and the CRM notes. */
export function autoSummary(auto: AutoDetails): [string, string][] {
  const rows: [string, string][] = [
    ["Véhicule", `${auto.brand} ${auto.model} · ${optionLabel(ENERGIES, auto.energy)} · ${auto.firstRegistrationYear}`],
    ["Immatriculation", auto.plate || "Non renseignée"],
    ["Financement", optionLabel(FINANCINGS, auto.financing)],
    ["Usage", `${optionLabel(USAGES, auto.usage)} · ${optionLabel(MILEAGES, auto.mileage)} / an`],
    ["Stationnement la nuit", optionLabel(PARKINGS, auto.parking)],
    ["Conducteur principal", `Né(e) le ${auto.birthDate} · permis B depuis ${auto.licenseDate}`],
    ["Bonus-malus", optionLabel(BONUSES, auto.bonus)],
    ["Assuré ces 36 derniers mois", optionLabel(INSURED_HISTORY, auto.insuredHistory)],
    ["Sinistres (36 mois)", optionLabel(CLAIMS, auto.claims)],
    ["Résilié par un assureur", optionLabel(TERMINATIONS, auto.termination)],
    ["Suspension / annulation de permis", optionLabel(YES_NO, auto.licenseIssue)],
    [
      "Conducteur secondaire",
      auto.secondaryDriver === "oui"
        ? `Oui · né(e) le ${auto.secondaryBirthDate} · permis depuis ${auto.secondaryLicenseDate}`
        : "Non",
    ],
    ["Formule souhaitée", optionLabel(FORMULAS, auto.formula)],
  ]
  return rows
}
