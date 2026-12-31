/**
 * PER (Plan Épargne Retraite) simulator: projected capital at retirement and the income-tax saving
 * from deducting the payments. Pure and deterministic, so the page and the server (CRM) agree.
 *
 * Tax: 2026 scale (2025 income) per share of the household, with the cap on the family-quotient
 * benefit and the décote. Deduction ceiling: the visitor's own yearly ceiling only (no unused
 * ceilings from earlier years, no sharing with the spouse), so the saving is never overstated.
 * Simplifications: the income asked is the net taxable income, used as professional income too.
 */

export const PER_STATUSES = ["salarie", "independant", "fonctionnaire", "autre"] as const
export type PerStatus = (typeof PER_STATUSES)[number]

export const PER_STATUS_LABELS: Record<PerStatus, string> = {
  salarie: "Salarié",
  independant: "Indépendant / Chef d'entreprise",
  fonctionnaire: "Fonctionnaire",
  autre: "Autre",
}

/** Yearly net taxable income, in euros, typed by the visitor (0 = no income). */
export const INCOME_MAX = 2_000_000

export const FAMILY_SITUATIONS = ["seul", "couple"] as const
export type FamilySituation = (typeof FAMILY_SITUATIONS)[number]

export const FAMILY_LABELS: Record<FamilySituation, string> = {
  seul: "Célibataire, divorcé(e) ou veuf(ve)",
  couple: "Marié(e) / Pacsé(e)",
}

/** Dependent children: "4" means 4 or more. */
export const CHILDREN_VALUES = ["0", "1", "2", "3", "4"] as const
export type ChildrenCount = (typeof CHILDREN_VALUES)[number]

/** How the visitor saves: one payment, monthly payments, or both. */
export const SAVING_MODES = ["unique", "mensuel", "mixte"] as const
export type SavingMode = (typeof SAVING_MODES)[number]

export const SAVING_MODE_LABELS: Record<SavingMode, string> = {
  unique: "Un versement unique",
  mensuel: "Des versements mensuels",
  mixte: "Combiner les deux",
}

export function hasInitial(mode: SavingMode): boolean {
  return mode !== "mensuel"
}

export function hasMonthly(mode: SavingMode): boolean {
  return mode !== "unique"
}

export const INITIAL_MIN = 500
export const INITIAL_MAX = 1_000_000

export const MONTHLY_MIN = 20
export const MONTHLY_MAX = 5_000

export const AGE_MIN = 18
export const AGE_MAX = 69
export const RETIREMENT_AGE_DEFAULT = 64
export const RETIREMENT_AGE_MIN = 60
export const RETIREMENT_AGE_MAX = 70

export type PerAnswers = {
  status: PerStatus
  age: number
  retirementAge: number
  /** Yearly net taxable income of the visitor, in euros. */
  income: number
  family: FamilySituation
  children: ChildrenCount
  /** Yearly net taxable income of the spouse, in euros; 0 for a single person. */
  spouseIncome: number
  mode: SavingMode
  /** Payment on opening, in euros; 0 with monthly payments only. */
  initial: number
  /** Monthly payment, in euros; 0 with a single payment only. */
  monthly: number
}

/* ── Settings (simulation values, to calibrate with the partners) ── */

export const PER_SETTINGS = {
  /** Yearly return, net of fees, assumed constant. Not guaranteed. */
  annualReturn: 0.04,
  /** Plafond annuel de la Sécurité sociale 2026 (self-employed ceiling) and 2025 (employees' ceiling). */
  pass: 48_060,
  passPreviousYear: 47_100,
  tax: {
    /** 2026 scale (2025 income), per share: rate applies above `from`. */
    brackets: [
      { from: 0, rate: 0 },
      { from: 11_600, rate: 0.11 },
      { from: 29_579, rate: 0.3 },
      { from: 84_577, rate: 0.41 },
      { from: 181_917, rate: 0.45 },
    ],
    /** Cap on the benefit of each extra half share. */
    halfShareCap: 1_807,
    /** Cap on the benefit of the two half shares of a single parent's first child. */
    singleParentCap: 4_262,
    decote: { seul: 897, couple: 1_483, rate: 0.4525 },
  },
} as const

/* ── Income tax ──────────────────────────────────────────────────── */

export function householdIncome(answers: Pick<PerAnswers, "income" | "family" | "spouseIncome">): number {
  return answers.income + (answers.family === "couple" ? answers.spouseIncome : 0)
}

/** Number of shares: 1 or 2, plus ½ for each of the first two children and 1 from the third; +½ for a single parent. */
export function taxShares(family: FamilySituation, children: ChildrenCount): number {
  const count = Number(children)
  const base = family === "couple" ? 2 : 1
  const forChildren = Math.min(count, 2) * 0.5 + Math.max(count - 2, 0)
  const singleParent = family === "seul" && count > 0 ? 0.5 : 0
  return base + forChildren + singleParent
}

function scaleTax(income: number, shares: number): number {
  const perShare = income / shares
  const { brackets } = PER_SETTINGS.tax
  let tax = 0
  brackets.forEach((bracket, index) => {
    const upper = brackets[index + 1]?.from ?? Number.POSITIVE_INFINITY
    if (perShare > bracket.from) tax += (Math.min(perShare, upper) - bracket.from) * bracket.rate
  })
  return tax * shares
}

/** Income tax of the household, after the family-quotient cap and the décote. */
export function incomeTax(income: number, family: FamilySituation, children: ChildrenCount): number {
  const { halfShareCap, singleParentCap, decote } = PER_SETTINGS.tax
  const baseShares = family === "couple" ? 2 : 1
  const shares = taxShares(family, children)
  const withChildren = scaleTax(income, shares)
  const extraHalfShares = (shares - baseShares) * 2
  const singleParentExtra = family === "seul" && Number(children) > 0 ? singleParentCap - 2 * halfShareCap : 0
  const cap = extraHalfShares * halfShareCap + singleParentExtra
  let tax = Math.max(withChildren, scaleTax(income, baseShares) - cap)
  const allowance = decote[family]
  if (tax < allowance / decote.rate) tax -= allowance - decote.rate * tax
  return Math.max(0, Math.round(tax))
}

/** Marginal rate: the bracket of the income per share. */
export function marginalRate(income: number, shares: number): number {
  const perShare = income / shares
  const bracket = [...PER_SETTINGS.tax.brackets].reverse().find((item) => perShare > item.from)
  return bracket?.rate ?? 0
}

/** The visitor's yearly deduction ceiling for PER payments. */
export function deductionCeiling(status: PerStatus, income: number): number {
  const { pass, passPreviousYear } = PER_SETTINGS
  if (status === "independant") {
    const profit = Math.min(income, 8 * pass)
    return Math.round(Math.max(0.1 * profit + 0.15 * Math.max(0, profit - pass), 0.1 * pass))
  }
  return Math.round(Math.max(0.1 * Math.min(income, 8 * passPreviousYear), 0.1 * passPreviousYear))
}

/* ── Simulation ──────────────────────────────────────────────────── */

export type PerYearPoint = { age: number; capital: number; paid: number }

export type PerProjection = {
  years: number
  /** Projected capital at retirement, rounded to the hundred. */
  capital: number
  /** Total payments over the years (initial payment included). */
  totalPaid: number
  /** Capital minus payments. */
  gains: number
  /** Capital and payments at each birthday, from today to retirement. */
  series: PerYearPoint[]
}

/**
 * Capital at retirement: the initial payment grows from today, monthly payments are made at each
 * month end. Needs only the ages and the amounts, so step 5 can show it live.
 */
export function projectSavings(input: { age: number; retirementAge: number; initial: number; monthly: number }): PerProjection {
  const { age, initial, monthly } = input
  const years = Math.max(1, input.retirementAge - age)
  const monthlyRate = (1 + PER_SETTINGS.annualReturn) ** (1 / 12) - 1
  const valueAfter = (months: number) =>
    initial * (1 + monthlyRate) ** months +
    (monthlyRate === 0 ? monthly * months : (monthly * ((1 + monthlyRate) ** months - 1)) / monthlyRate)

  const series: PerYearPoint[] = Array.from({ length: years + 1 }, (_, year) => ({
    age: age + year,
    capital: Math.round(valueAfter(year * 12)),
    paid: initial + monthly * 12 * year,
  }))
  const capital = Math.round(valueAfter(years * 12) / 100) * 100
  const totalPaid = initial + monthly * 12 * years
  return { years, capital, totalPaid, gains: Math.max(0, capital - totalPaid), series }
}

export type PerSimulation = PerProjection & {
  initial: number
  yearlyPayment: number
  /** Part of the yearly monthly payments that is deductible. */
  deductible: number
  ceiling: number
  /** Marginal tax rate of the household (0 to 0.45). */
  marginalRate: number
  taxBefore: number
  /** Tax saving of the first year: initial payment plus that year's monthly payments, within the ceiling. */
  firstYearTaxSaving: number
  /** Tax saving of each later year, from the monthly payments only, assumed constant. */
  yearlyTaxSaving: number
  /** Monthly cost once the tax saving is counted; 0 without monthly payments. */
  monthlyEffort: number
  /** Tax saving over all the years. */
  totalTaxSaving: number
}

export function simulatePer(answers: PerAnswers): PerSimulation {
  const initial = hasInitial(answers.mode) ? answers.initial : 0
  const monthly = hasMonthly(answers.mode) ? answers.monthly : 0
  const projection = projectSavings({ age: answers.age, retirementAge: answers.retirementAge, initial, monthly })

  const income = householdIncome(answers)
  const shares = taxShares(answers.family, answers.children)
  const yearlyPayment = monthly * 12
  const ceiling = deductionCeiling(answers.status, answers.income)
  const taxBefore = incomeTax(income, answers.family, answers.children)
  const savingFor = (payment: number) => taxBefore - incomeTax(income - Math.min(payment, ceiling), answers.family, answers.children)
  const yearlyTaxSaving = savingFor(yearlyPayment)
  const firstYearTaxSaving = savingFor(initial + yearlyPayment)

  return {
    ...projection,
    initial,
    yearlyPayment,
    deductible: Math.min(yearlyPayment, ceiling),
    ceiling,
    marginalRate: marginalRate(income, shares),
    taxBefore,
    firstYearTaxSaving,
    yearlyTaxSaving,
    monthlyEffort: monthly > 0 ? Math.round(monthly - yearlyTaxSaving / 12) : 0,
    totalTaxSaving: firstYearTaxSaving + yearlyTaxSaving * (projection.years - 1),
  }
}

const EURO = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

export function formatEuro(value: number): string {
  return EURO.format(value)
}

export function formatRate(rate: number): string {
  return `${Math.round(rate * 100)} %`
}

/** The answers as readable label / value rows, for the CRM and the sales email. */
export function perSummary(answers: PerAnswers): [label: string, value: string][] {
  const income = `${formatEuro(answers.income)} / an`
  const spouse = answers.spouseIncome > 0 ? `${formatEuro(answers.spouseIncome)} / an` : "Sans revenu"
  const children = answers.children === "4" ? "4 ou plus" : answers.children
  return [
    ["Situation professionnelle", PER_STATUS_LABELS[answers.status]],
    ["Âge", `${answers.age} ans`],
    ["Départ à la retraite", `${answers.retirementAge} ans`],
    ["Revenu net imposable", income],
    ["Situation familiale", FAMILY_LABELS[answers.family]],
    ...(answers.family === "couple" ? ([["Revenu du conjoint", spouse]] satisfies [string, string][]) : []),
    ["Enfants à charge", children],
    ["Mode d'épargne", SAVING_MODE_LABELS[answers.mode]],
    ...(hasInitial(answers.mode) ? ([["Versement initial", formatEuro(answers.initial)]] satisfies [string, string][]) : []),
    ...(hasMonthly(answers.mode)
      ? ([["Versement mensuel", `${formatEuro(answers.monthly)} / mois`]] satisfies [string, string][])
      : []),
  ]
}
