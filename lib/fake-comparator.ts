/**
 * Fake (simulated) insurance comparator.
 *
 * Prices follow the coverage levels chosen per category (éco < moyen < renforcé < max).
 *
 * Deterministic, pure and dependency-free: the same input always yields the
 * same three offers, so the client preview and the server-side recomputation
 * in `/api/crm/leads` always agree.
 *
 * To plug in a real tarificator later, implement the `Comparator` type below
 * (e.g. an async function calling the partner API) and swap the export used by
 * `features/quote-funnel` and `server/crm`.
 */

import type { AutoDetails } from "@/lib/quote/auto"
import { type AutoFormula, priceAutoQuote } from "@/lib/quote/auto-pricing"
import {
  COVERAGE_LEVEL_LABELS,
  COVERAGE_LEVELS,
  type CoverageLevel,
  coverageLevelDisplay,
  type InsuranceType,
  PRODUCTS,
} from "@/lib/quote/products"

export const OFFER_IDS = ["essentielle", "equilibre", "integrale"] as const
export type OfferId = (typeof OFFER_IDS)[number]

export type ComparatorInput = {
  insuranceType: InsuranceType
  beneficiaries: string
  birthYear: number
  spouseBirthYear?: number
  childrenBirthYears?: number[]
  regimeSocial: string
  postalCode: string
  coverageNeeds: Record<string, CoverageLevel>
  /** Year used to compute ages — injected to keep the function pure. */
  referenceYear: number
  /** Car quotes: the tarificateur answers. The three offers are then priced by `priceAutoQuote`. */
  auto?: AutoDetails
  /** Day used by the car tarificateur (licence seniority, vehicle age). Defaults to now. */
  today?: Date
}

export type OfferCoverage = {
  key: string
  label: string
  level: CoverageLevel
  levelLabel: string
  /** Human-readable guarantee, e.g. "150%" for santé or "Incluse" for auto. */
  display: string
  /** `false` when the formula does not cover it (car third-party cover has no theft guarantee). */
  included?: boolean
}

export type SimulatedOffer = {
  id: OfferId
  name: string
  tagline: string
  monthlyPrice: number
  /** Car quotes: the yearly premium the monthly price comes from. */
  annualPrice?: number
  recommended: boolean
  coverage: OfferCoverage[]
  highlights: string[]
  simulated: true
}

export type Comparator = (input: ComparatorInput) => SimulatedOffer[]

type TierDefinition = {
  id: OfferId
  name: string
  tagline: string
  levelShift: -1 | 0 | 1
  priceFactor: number
}

const TIERS: readonly TierDefinition[] = [
  {
    id: "essentielle",
    name: "Formule Essentielle",
    tagline: "L'essentiel au meilleur prix",
    levelShift: -1,
    priceFactor: 0.88,
  },
  {
    id: "equilibre",
    name: "Formule Équilibre",
    tagline: "Le meilleur rapport garanties / prix",
    levelShift: 0,
    priceFactor: 1,
  },
  {
    id: "integrale",
    name: "Formule Intégrale",
    tagline: "Une protection maximale",
    levelShift: 1,
    priceFactor: 1.15,
  },
]

/** Relative cost of each coverage level. */
const LEVEL_WEIGHT: Record<CoverageLevel, number> = { eco: 0.8, moyen: 1, renforce: 1.25, max: 1.55 }

const SUBJECT_FACTOR: Record<InsuranceType, Record<string, number>> = {
  sante: { moi: 1, couple: 1.9, enfants: 1.55, famille: 2.4 },
  auto: { citadine: 0.9, berline: 1.15, utilitaire: 1.25, electrique: 1.05 },
  habitation: { appartement: 1, maison: 1.45, location: 0.75, "residence-secondaire": 1.1 },
  emprunteur: {
    "residence-principale": 1,
    "residence-secondaire": 1.05,
    "investissement-locatif": 0.95,
    changement: 0.9,
  },
  rcpro: { conseil: 1, batiment: 1.8, commerce: 1.2, sante: 1.35 },
  moto: { moto: 1.2, "scooter-125": 0.75, scooter: 1, cyclomoteur: 0.55 },
  prevoyance: { salarie: 1, tns: 1.15, dirigeant: 1.2, retraite: 0.85 },
  animaux: { chien: 1, chat: 0.8, "chien-categorie": 1.3, nac: 0.65 },
}

const SITUATION_FACTOR: Record<InsuranceType, Record<string, number>> = {
  sante: { general: 1, tns: 1.08, retraite: 1.15, "alsace-moselle": 0.82 },
  auto: { "jeune-conducteur": 1.65, experimente: 1, "bonus-max": 0.82, malusse: 1.45 },
  habitation: {
    "proprietaire-occupant": 1,
    "proprietaire-non-occupant": 0.7,
    locataire: 0.85,
    colocataire: 0.8,
  },
  emprunteur: { salarie: 1, fonctionnaire: 0.92, independant: 1.15, "sans-activite": 1.3 },
  rcpro: { "micro-entreprise": 0.85, "eurl-sasu": 1, "sarl-sas": 1.2, "profession-liberale": 1.1 },
  moto: { debutant: 1.6, experimente: 1, "bonus-max": 0.82, malusse: 1.4 },
  prevoyance: { seul: 1, marie: 1.05, "marie-enfants": 1.1, "seul-enfants": 1.08 },
  animaux: { bebe: 0.85, jeune: 1, adulte: 1.2, senior: 1.5 },
}

const HIGH_COST_DEPARTMENTS = new Set(["75", "92", "93", "94"])
const MID_COST_DEPARTMENTS = new Set(["06", "13", "69", "78", "91", "95"])

function clampLevelIndex(index: number): number {
  return Math.min(COVERAGE_LEVELS.length - 1, Math.max(0, index))
}

function shiftLevel(level: CoverageLevel, shift: number): CoverageLevel {
  const index = clampLevelIndex(COVERAGE_LEVELS.indexOf(level) + shift)
  return COVERAGE_LEVELS[index] ?? level
}

function ageFactor(input: ComparatorInput): number {
  const ages = [input.birthYear, input.spouseBirthYear]
    .filter((year): year is number => typeof year === "number")
    .map((year) => Math.max(0, input.referenceYear - year))
  const averageAge = ages.reduce((sum, age) => sum + age, 0) / Math.max(1, ages.length)

  switch (input.insuranceType) {
    case "sante":
      return 0.75 + Math.max(0, averageAge - 20) * 0.018
    case "auto":
      if (averageAge < 25) return 1.3
      if (averageAge >= 70) return 1.15
      return 1
    case "emprunteur":
      // Borrower cover is mostly driven by age (death and disability risk).
      return 0.6 + Math.max(0, averageAge - 20) * 0.035
    default:
      return 1
  }
}

function regionFactor(postalCode: string): number {
  const department = postalCode.slice(0, 2)
  if (HIGH_COST_DEPARTMENTS.has(department)) return 1.12
  if (MID_COST_DEPARTMENTS.has(department)) return 1.06
  return 1
}

/** Small deterministic variation (±3%) so nearby profiles don't look identical. */
function jitter(seed: string): number {
  let hash = 0
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }
  return 0.97 + (hash % 61) / 1000
}

function roundPrice(value: number): number {
  return Math.round(value * 10) / 10
}

/** Average level weight across categories. */
function levelCost(levels: readonly CoverageLevel[]): number {
  return levels.reduce((sum, level) => sum + LEVEL_WEIGHT[level], 0) / Math.max(1, levels.length)
}

/**
 * How much more (or less) every formula costs because of the levels the visitor chose,
 * compared with the default "moyen" everywhere (weight 1). Based on the chosen levels,
 * not the tier-shifted ones, so each step éco → max changes all three prices.
 * Equals 1 for the default choice, so reference prices ("dès X €") are unchanged.
 */
function coverageFactor(desiredLevels: readonly CoverageLevel[]): number {
  return levelCost(desiredLevels) / LEVEL_WEIGHT.moyen
}

/** Price add-ons per tier: essentielle +0, equilibre +20, integrale +40. */
const TIER_ADDON: Record<OfferId, number> = { essentielle: 0, equilibre: 20, integrale: 40 }

const covered = (key: string, label: string, display: string, level: CoverageLevel = "max"): OfferCoverage => ({
  key,
  label,
  level,
  levelLabel: display,
  display,
})
const notCovered = (key: string, label: string, display: string): OfferCoverage => ({
  key,
  label,
  level: "eco",
  levelLabel: display,
  display,
  included: false,
})

/** Car formulas: the three tiers are the third-party, extended and all-risk covers. */
const AUTO_TIERS: Record<OfferId, { formula: AutoFormula; name: string; tagline: string; coverage: OfferCoverage[] }> = {
  essentielle: {
    formula: "tiers",
    name: "Au tiers",
    tagline: "L'essentiel obligatoire, au meilleur prix",
    coverage: [
      covered("responsabiliteCivile", "Responsabilité civile", "Incluse"),
      notCovered("volIncendie", "Vol & incendie", "Non inclus"),
      notCovered("brisDeGlace", "Bris de glace", "Non inclus"),
      covered("assistance", "Assistance", "Panne 50 km", "moyen"),
      notCovered("dommages", "Dommages tous accidents", "Non inclus"),
    ],
  },
  equilibre: {
    formula: "etendu",
    name: "Tiers étendu",
    tagline: "Vol, incendie et bris de glace en plus",
    coverage: [
      covered("responsabiliteCivile", "Responsabilité civile", "Incluse"),
      covered("volIncendie", "Vol & incendie", "Inclus"),
      covered("brisDeGlace", "Bris de glace", "Inclus"),
      covered("assistance", "Assistance", "0 km"),
      notCovered("dommages", "Dommages tous accidents", "Non inclus"),
    ],
  },
  integrale: {
    formula: "tous-risques",
    name: "Tous risques",
    tagline: "Votre voiture couverte, même responsable",
    coverage: [
      covered("responsabiliteCivile", "Responsabilité civile", "Incluse"),
      covered("volIncendie", "Vol & incendie", "Inclus"),
      covered("brisDeGlace", "Bris de glace", "Inclus"),
      covered("assistance", "Assistance", "0 km"),
      covered("dommages", "Dommages tous accidents", "Inclus"),
    ],
  },
}

export const simulateOffers: Comparator = (input) => {
  const offers = simulateGenericOffers(input)
  if (input.insuranceType !== "auto" || !input.auto) return offers
  const { prices } = priceAutoQuote(input.auto, input.today)
  return offers.map((offer) => {
    const tier = AUTO_TIERS[offer.id]
    const price = prices.find((item) => item.formula === tier.formula)
    if (!price) return offer
    return {
      ...offer,
      name: tier.name,
      tagline: tier.tagline,
      coverage: tier.coverage,
      monthlyPrice: price.monthlyPrice,
      annualPrice: price.annualPrice,
    }
  })
}

function simulateGenericOffers(input: ComparatorInput): SimulatedOffer[] {
  const product = PRODUCTS[input.insuranceType]

  const allAges = [
    Math.max(0, input.referenceYear - input.birthYear),
    ...(input.spouseBirthYear ? [Math.max(0, input.referenceYear - input.spouseBirthYear)] : []),
    ...(input.childrenBirthYears?.map((y) => Math.max(0, input.referenceYear - y)) ?? []),
  ]

  // Santé: price from sum of family ages × 1.08 with flat tier add-ons (preserves original behaviour).
  // All other products: use the product's base price scaled by profile factors, then
  // multiply by the tier's priceFactor so prices stay proportional.
  const isSante = input.insuranceType === "sante"

  const basePrice = isSante
    ? allAges.reduce((sum, a) => sum + a, 0) * 1.08
    : product.basePrice
        * (SUBJECT_FACTOR[input.insuranceType]?.[input.beneficiaries] ?? 1)
        * (SITUATION_FACTOR[input.insuranceType]?.[input.regimeSocial] ?? 1)
        * ageFactor(input)
        * regionFactor(input.postalCode)
        * jitter(`${input.insuranceType}-${input.beneficiaries}-${input.regimeSocial}-${input.birthYear}`)

  const levelsFactor = coverageFactor(
    product.coverage.map((category) => input.coverageNeeds[category.key] ?? "moyen"),
  )

  return TIERS.map((tier, tierIndex) => {
    const coverage: OfferCoverage[] = product.coverage.map((category) => {
      const desired = input.coverageNeeds[category.key] ?? "moyen"
      const level = shiftLevel(desired, tier.levelShift)
      return {
        key: category.key,
        label: category.label,
        level,
        levelLabel: COVERAGE_LEVEL_LABELS[level],
        display: coverageLevelDisplay(product, category, level),
      }
    })

    const monthlyPrice = isSante
      ? roundPrice((basePrice + TIER_ADDON[tier.id]) * levelsFactor)
      : roundPrice(basePrice * tier.priceFactor * levelsFactor)

    return {
      id: tier.id,
      name: tier.name,
      tagline: tier.tagline,
      monthlyPrice,
      recommended: tier.id === "equilibre",
      coverage,
      highlights: [...(product.tierHighlights[tierIndex] ?? [])],
      simulated: true,
    }
  })
}

/** "44 €" for whole euros (car tarificateur), "34,70 €" otherwise. */
export function formatMonthlyPrice(value: number): string {
  const digits = Number.isInteger(value) ? 0 : 2
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}
