/**
 * Fast car tarificateur: a rule-based, configurable price for the three car formulas.
 *
 *   P = B × Cd × Cv × Cu × Cf
 *   Cd = C(age) × C(licence seniority) × C(bonus-malus) × C(insured today)   — driver
 *   Cv = C(vehicle type)                                             — vehicle
 *   Cu = usage coefficient (not asked: neutral)                      — usage
 *   Cf = C(formula)                                                  — cover
 *
 * FICTIONAL development values, not real French insurer tariffs: prices are shown as
 * simulations and confirmed by an advisor. Pure and deterministic, so the funnel preview and
 * the server recomputation (CRM) agree.
 */

import { type AutoDetails, type BonusBand, bonusBand, type Insured, type LicenseSeniority, type VehicleCategory } from "./auto"

export const AUTO_FORMULAS = ["tiers", "etendu", "tous-risques"] as const
export type AutoFormula = (typeof AUTO_FORMULAS)[number]

export const AUTO_PRICING = {
  /** Annual base price, in euros. */
  basePrice: 420,
  driver: {
    /**
     * By age band, from the youngest: each band applies up to its `maxAge` included. Young and
     * very old drivers cost more; 30 to 64 is the reference.
     */
    age: [
      { maxAge: 20, coefficient: 1.3 },
      { maxAge: 24, coefficient: 1.15 },
      { maxAge: 29, coefficient: 1.05 },
      { maxAge: 64, coefficient: 1 },
      { maxAge: 74, coefficient: 1.05 },
      { maxAge: 99, coefficient: 1.2 },
    ],
    /** Under 3 years: the young-driver surcharge; 3 years and more: none. */
    licenseSeniority: { "moins-3": 1.35, "3-plus": 1 } satisfies Record<LicenseSeniority, number>,
    /** By coefficient: 0,50 → 0.90 · 0,51–0,99 → 0.95 · 1,00 → 1.00 · above 1,00 (malus) → 1.25 · unknown: neutral. */
    bonus: { "bonus-max": 0.9, intermediaire: 0.95, "sans-bonus": 1, malus: 1.25, inconnu: 1 } satisfies Record<BonusBand, number>,
    /** Not insured today: 1.10. */
    insured: { oui: 1, non: 1.1 } satisfies Record<Insured, number>,
  },
  /** By vehicle type: small city cars cost less to insure, premium and sports cars more. */
  vehicle: {
    "petite-citadine": 0.9,
    citadine: 1,
    compacte: 1.1,
    suv: 1.25,
    premium: 1.45,
    sportive: 1.7,
  } satisfies Record<VehicleCategory, number>,
  /** Usage is not asked: neutral coefficient. */
  usage: 1,
  formula: { tiers: 1, etendu: 1.25, "tous-risques": 1.55 } satisfies Record<AutoFormula, number>,
} as const

export type AutoPriceBreakdown = {
  driver: number
  vehicle: number
  usage: number
  /** B × Cd × Cv × Cu: the third-party price before the formula coefficient. */
  common: number
}

export type AutoFormulaPrice = { formula: AutoFormula; annualPrice: number; monthlyPrice: number }

export type AutoQuote = { breakdown: AutoPriceBreakdown; prices: AutoFormulaPrice[] }

/** Coefficient of the age band the driver falls in (the last band past its end). */
export function ageCoefficient(age: number): number {
  const bands = AUTO_PRICING.driver.age
  return (bands.find((band) => age <= band.maxAge) ?? bands[bands.length - 1])?.coefficient ?? 1
}

export function priceAutoQuote(auto: AutoDetails): AutoQuote {
  const config = AUTO_PRICING
  const driver =
    ageCoefficient(Number(auto.age)) *
    config.driver.licenseSeniority[auto.licenseSeniority] * config.driver.bonus[bonusBand(auto.bonus)] * config.driver.insured[auto.insured]
  const vehicle = config.vehicle[auto.category]
  const common = config.basePrice * driver * vehicle * config.usage

  return {
    breakdown: { driver, vehicle, usage: config.usage, common },
    prices: AUTO_FORMULAS.map((formula) => {
      const annualPrice = Math.round(common * config.formula[formula])
      return { formula, annualPrice, monthlyPrice: Math.round(annualPrice / 12) }
    }),
  }
}
