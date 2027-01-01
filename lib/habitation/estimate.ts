/**
 * Quick home-insurance estimate (assurance habitation): an indicative monthly price from five
 * answers. Pure and deterministic, so the page and the server (CRM) agree.
 *
 * Tarif = prix de base × coefficient logement × statut × usage × surface × zone géographique.
 * The coefficients are simulation values, calibrated on the 2026 market averages published by
 * French comparators (Selectra, Meilleurtaux, Monimmeuble): about 110 €/year for a small rented
 * flat, 330 €/year for an owner-occupied house, 90–160 €/year for a landlord (PNO). To replace with
 * the partner insurers' own grids.
 */

export const HOME_TYPES = ["appartement", "maison"] as const
export type HomeType = (typeof HOME_TYPES)[number]

export const HOME_TYPE_LABELS: Record<HomeType, string> = {
  appartement: "Appartement",
  maison: "Maison",
}

export const HOME_STATUSES = ["locataire", "proprietaire", "pno"] as const
export type HomeStatus = (typeof HOME_STATUSES)[number]

export const HOME_STATUS_LABELS: Record<HomeStatus, string> = {
  locataire: "Locataire",
  proprietaire: "Propriétaire occupant",
  pno: "Propriétaire non occupant (PNO)",
}

/** Occupants answer principale / secondaire; a landlord (PNO) answers loué / vacant. */
export const HOME_USAGES = ["principale", "secondaire", "loue", "vacant"] as const
export type HomeUsage = (typeof HOME_USAGES)[number]

export const HOME_USAGE_LABELS: Record<HomeUsage, string> = {
  principale: "Résidence principale",
  secondaire: "Résidence secondaire",
  loue: "Logement loué",
  vacant: "Logement vacant",
}

/** The usages offered for a status. */
export function usagesFor(status: HomeStatus | ""): readonly HomeUsage[] {
  return status === "pno" ? ["loue", "vacant"] : ["principale", "secondaire"]
}

export const HOME_SURFACE_MIN = 9
export const HOME_SURFACE_MAX = 1000

export type HomeAnswers = {
  homeType: HomeType
  status: HomeStatus
  usage: HomeUsage
  /** Living area in m². */
  surface: number
  postalCode: string
  /** Town picked from the postal code; "" when the lookup failed. */
  city: string
}

/* ── Settings (simulation values, to calibrate with the partners) ── */

export const HOME_SETTINGS = {
  /** Monthly price of the reference: a rented flat of 30 to 60 m², main home, standard area. */
  basePrice: 12,
  homeType: { appartement: 1, maison: 1.3 } satisfies Record<HomeType, number>,
  /** An owner also insures the walls; a landlord covers the building and its liability, not furniture. */
  status: { locataire: 1, proprietaire: 1.45, pno: 0.65 } satisfies Record<HomeStatus, number>,
  /** A home often empty is more exposed to theft and unnoticed water damage. */
  usage: { principale: 1, secondaire: 1.3, loue: 1, vacant: 1.15 } satisfies Record<HomeUsage, number>,
  /** Per surface band (inclusive upper bound, m²). */
  surface: [
    { max: 29, coef: 0.8 },
    { max: 60, coef: 1 },
    { max: 100, coef: 1.3 },
    { max: 150, coef: 1.6 },
    { max: Number.POSITIVE_INFINITY, coef: 2 },
  ],
  /** Per département (first 2 or 3 digits of the postal code): theft and climate exposure. */
  zone: {
    dom: 1.35,
    high: 1.2,
    raised: 1.1,
    standard: 1,
  },
  /** Lowest monthly price. */
  monthlyFloor: 6,
} as const

/** Paris and its inner suburbs, and the Mediterranean coast (theft, storms, floods, wildfires). */
const HIGH_ZONE = new Set(["75", "92", "93", "94", "13", "06", "83", "2A", "2B", "20"])
/** Other big cities and areas exposed to floods or storms. */
const RAISED_ZONE = new Set(["77", "78", "91", "95", "69", "59", "31", "33", "34", "30", "11", "66", "84", "44", "67"])

export type HomeZone = keyof typeof HOME_SETTINGS.zone

export function zoneOf(postalCode: string): HomeZone {
  if (postalCode.startsWith("97")) return "dom"
  const dept = postalCode.slice(0, 2)
  if (HIGH_ZONE.has(dept)) return "high"
  if (RAISED_ZONE.has(dept)) return "raised"
  return "standard"
}

export function surfaceCoef(surface: number): number {
  return HOME_SETTINGS.surface.find((band) => surface <= band.max)?.coef ?? 2
}

export const HOME_GUARANTEES = ["Incendie", "Dégâts des eaux", "Responsabilité civile", "Événements climatiques"] as const

export const HOME_HYPOTHESES = [
  "Formule multirisque standard, franchise habituelle",
  "Aucun sinistre déclaré ces 3 dernières années",
  "Mobilier d'une valeur courante pour la surface du logement",
  "Tarifs moyens du marché observés en 2026",
] as const

/* ── Estimate ────────────────────────────────────────────────────── */

export type HomeEstimate = {
  /** Monthly price, in euros with cents. */
  monthly: number
  /** Monthly price times 12, rounded to the euro. */
  yearly: number
  zone: HomeZone
}

const roundCents = (value: number) => Math.round(value * 100) / 100

export function estimateHomeInsurance(answers: HomeAnswers): HomeEstimate {
  const s = HOME_SETTINGS
  const zone = zoneOf(answers.postalCode)
  const raw =
    s.basePrice *
    s.homeType[answers.homeType] *
    s.status[answers.status] *
    s.usage[answers.usage] *
    surfaceCoef(answers.surface) *
    s.zone[zone]
  const monthly = roundCents(Math.max(s.monthlyFloor, raw))
  return { monthly, yearly: Math.round(monthly * 12), zone }
}

const EURO = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const EURO_CENTS = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 })

export function formatEuro(value: number): string {
  return EURO.format(value)
}

/** "9,90 €" */
export function formatMonthly(value: number): string {
  return EURO_CENTS.format(value)
}

/** The answers as readable label / value rows, for the CRM and the sales email. */
export function homeSummary(answers: HomeAnswers): [label: string, value: string][] {
  return [
    ["Logement", HOME_TYPE_LABELS[answers.homeType]],
    ["Statut", HOME_STATUS_LABELS[answers.status]],
    ["Usage", HOME_USAGE_LABELS[answers.usage]],
    ["Surface", `${answers.surface} m²`],
    ["Localisation", answers.city ? `${answers.postalCode} ${answers.city}` : answers.postalCode],
  ]
}
