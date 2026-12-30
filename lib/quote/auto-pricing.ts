/**
 * Fast car tarificateur: a rule-based, configurable price for the three car formulas.
 *
 *   P = B × Cd × Cv × Cu × Cf
 *   Cd = C(licence seniority) × C(bonus-malus) × C(insured today)   — driver
 *   Cv = vehicle coefficient (not asked: neutral)                    — vehicle
 *   Cu = usage coefficient (not asked: neutral)                      — usage
 *   Cf = C(formula)                                                  — cover
 *
 * FICTIONAL development values, not real French insurer tariffs: prices are shown as
 * simulations and confirmed by an advisor. Pure and deterministic, so the funnel preview and
 * the server recomputation (CRM) agree.
 */

import { type AutoDetails, type BonusBand, bonusBand, type Insured, type LicenseSeniority } from "./auto"

export const AUTO_FORMULAS = ["tiers", "etendu", "tous-risques"] as const
export type AutoFormula = (typeof AUTO_FORMULAS)[number]

export const AUTO_PRICING = {
  /** Annual base price, in euros. */
  basePrice: 420,
  driver: {
    /** Under 3 years: the young-driver surcharge; 3 years and more: none. */
    licenseSeniority: { "moins-3": 1.35, "3-plus": 1 } satisfies Record<LicenseSeniority, number>,
    /** By coefficient: 0,50 → 0.90 · 0,51–0,99 → 0.95 · 1,00 → 1.00 · above 1,00 (malus) → 1.25. */
    bonus: { "bonus-max": 0.9, intermediaire: 0.95, "sans-bonus": 1, malus: 1.25 } satisfies Record<BonusBand, number>,
    /** Not insured today: 1.10. */
    insured: { oui: 1, non: 1.1 } satisfies Record<Insured, number>,
  },
  /** Neither the vehicle (power, age, energy) nor its usage is asked: neutral coefficients. */
  vehicle: 1,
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

export function priceAutoQuote(auto: AutoDetails): AutoQuote {
  const config = AUTO_PRICING
  const driver =
    config.driver.licenseSeniority[auto.licenseSeniority] * config.driver.bonus[bonusBand(auto.bonus)] * config.driver.insured[auto.insured]
  const common = config.basePrice * driver * config.vehicle * config.usage

  return {
    breakdown: { driver, vehicle: config.vehicle, usage: config.usage, common },
    prices: AUTO_FORMULAS.map((formula) => {
      const annualPrice = Math.round(common * config.formula[formula])
      return { formula, annualPrice, monthlyPrice: Math.round(annualPrice / 12) }
    }),
  }
}
