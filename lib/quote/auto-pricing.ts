/**
 * Fast car tarificateur: a rule-based, configurable price for the three car formulas.
 *
 *   P = B × Cd × Cv × Cu × Cf
 *   Cd = C(experience) × C(bonus) × C(insurance situation)   — driver
 *   Cv = C(fiscal power) × C(vehicle age) × C(energy)        — vehicle
 *   Cu = C(usage)                                            — usage
 *   Cf = C(formula)                                          — cover
 *
 * FICTIONAL development values, not real French insurer tariffs: prices are shown as
 * simulations and confirmed by an advisor. Pure and deterministic for a given `today`,
 * so the funnel preview and the server recomputation (CRM) agree.
 */

import { type AutoDetails, type Energy, type InsuranceStatus, parseCrm, parseFrenchDate, type Usage, yearsBetween } from "./auto"

export const AUTO_FORMULAS = ["tiers", "etendu", "tous-risques"] as const
export type AutoFormula = (typeof AUTO_FORMULAS)[number]

export const AUTO_PRICING = {
  /** Annual base price, in euros. */
  basePrice: 420,
  driver: {
    /** Years since the licence was obtained: first band whose `maxYears` is above. */
    experience: [
      { maxYears: 2, coefficient: 1.35 },
      { maxYears: 5, coefficient: 1.15 },
      { maxYears: Number.POSITIVE_INFINITY, coefficient: 1 },
    ],
    /** Bonus-malus coefficient (CRM): up to 0,80 bonus, up to 1,00 neutral, above malus. */
    bonus: [
      { maxCrm: 0.8, coefficient: 0.9 },
      { maxCrm: 1, coefficient: 1 },
      { maxCrm: Number.POSITIVE_INFINITY, coefficient: 1.25 },
    ],
    insuranceStatus: { assure: 1, "non-assure": 1.1, "premier-contrat": 1.15 } satisfies Record<InsuranceStatus, number>,
  },
  vehicle: {
    /** Fiscal power (CV): up to 5 low, up to 8 medium, above high. */
    power: [
      { maxCv: 5, coefficient: 0.9 },
      { maxCv: 8, coefficient: 1 },
      { maxCv: Number.POSITIVE_INFINITY, coefficient: 1.2 },
    ],
    /** Vehicle age in years: up to 2 new, up to 10 recent, above old. */
    age: [
      { maxYears: 2, coefficient: 1.1 },
      { maxYears: 10, coefficient: 1 },
      { maxYears: Number.POSITIVE_INFINITY, coefficient: 0.95 },
    ],
    energy: { essence: 1, diesel: 1.05, hybride: 1.08, electrique: 1.1 } satisfies Record<Energy, number>,
  },
  usage: { prive: 1, "prive-trajet": 1.1, professionnel: 1.25 } satisfies Record<Usage, number>,
  formula: { tiers: 1, etendu: 1.25, "tous-risques": 1.55 } satisfies Record<AutoFormula, number>,
} as const

/** Coefficient of the first band whose upper bound is not exceeded (`strict`: value must stay below it). */
function band<T extends { coefficient: number }>(bands: readonly T[], bound: (band: T) => number, value: number, strict: boolean) {
  const match = bands.find((item) => (strict ? value < bound(item) : value <= bound(item)))
  return match?.coefficient ?? 1
}

export type AutoPriceBreakdown = {
  driver: number
  vehicle: number
  usage: number
  /** B × Cd × Cv × Cu: the third-party price before the formula coefficient. */
  common: number
}

export type AutoFormulaPrice = { formula: AutoFormula; annualPrice: number; monthlyPrice: number }

export type AutoQuote = { breakdown: AutoPriceBreakdown; prices: AutoFormulaPrice[] }

export function priceAutoQuote(auto: AutoDetails, today: Date = new Date()): AutoQuote {
  const config = AUTO_PRICING
  const license = parseFrenchDate(auto.licenseDate)
  // Licence seniority in whole years (dedicated date difference, not an age).
  const experienceYears = license ? Math.max(0, yearsBetween(license, today)) : 0
  const crm = parseCrm(auto.crm) ?? 1
  const vehicleAge = Math.max(0, today.getFullYear() - Number(auto.firstRegistrationYear))

  const driver =
    band(config.driver.experience, (item) => item.maxYears, experienceYears, true) *
    band(config.driver.bonus, (item) => item.maxCrm, crm, false) *
    config.driver.insuranceStatus[auto.insuranceStatus]
  const vehicle =
    band(config.vehicle.power, (item) => item.maxCv, Number(auto.fiscalPower), false) *
    band(config.vehicle.age, (item) => item.maxYears, vehicleAge, false) *
    config.vehicle.energy[auto.energy]
  const usage = config.usage[auto.usage]
  const common = config.basePrice * driver * vehicle * usage

  return {
    breakdown: { driver, vehicle, usage, common },
    prices: AUTO_FORMULAS.map((formula) => {
      const annualPrice = Math.round(common * config.formula[formula])
      return { formula, annualPrice, monthlyPrice: Math.round(annualPrice / 12) }
    }),
  }
}
