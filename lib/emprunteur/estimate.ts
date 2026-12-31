/**
 * Quick borrower-insurance estimate (assurance emprunteur): an indicative monthly price from five
 * answers. Pure and deterministic, so the page and the server (CRM) agree.
 *
 * Hypothesis shown to the visitor: non-smoker, guarantees Décès, PTIA, IPT and ITT, 100 % of the
 * loan covered (50 % each for two borrowers), yearly rate on the borrowed capital by age band.
 * The rates are simulation values, to calibrate with the partners.
 */

export const LOAN_SITUATIONS = ["nouveau", "en-cours"] as const
export type LoanSituation = (typeof LOAN_SITUATIONS)[number]

export const LOAN_SITUATION_LABELS: Record<LoanSituation, string> = {
  nouveau: "Nouveau prêt immobilier",
  "en-cours": "Prêt immobilier en cours",
}

export const BORROWER_COUNTS = ["seul", "deux"] as const
export type BorrowerCount = (typeof BORROWER_COUNTS)[number]

export const BORROWER_LABELS: Record<BorrowerCount, string> = {
  seul: "Seul",
  deux: "À deux",
}

export const BORROWER_AGE_MIN = 18
export const BORROWER_AGE_MAX = 80
export const LOAN_AMOUNT_MIN = 10_000
export const LOAN_AMOUNT_MAX = 2_000_000
export const LOAN_YEARS_MIN = 1
export const LOAN_YEARS_MAX = 35

export type LoanAnswers = {
  situation: LoanSituation
  borrowers: BorrowerCount
  age: number
  /** Age of the co-borrower; 0 when borrowing alone. */
  coAge: number
  /** Loan amount, or the capital still owed for a loan in progress, in euros. */
  amount: number
  /** Loan length, or the years left for a loan in progress. */
  years: number
}

/* ── Settings (simulation values, to calibrate with the partners) ── */

export const LOAN_SETTINGS = {
  /**
   * Yearly rate on the insured capital, per age band (inclusive upper age): non-smoker, delegated
   * insurance, death/PTIA/IPT/ITT. Average market rates published by French comparators for 2026
   * (Reassurez-moi, Magnolia, Meilleurtaux); past 60 they are sparse, so those bands are rounded up.
   * To replace with the partner insurers' own grids.
   */
  rateByAge: [
    { maxAge: 29, rate: 0.001 },
    { maxAge: 34, rate: 0.0012 },
    { maxAge: 39, rate: 0.0016 },
    { maxAge: 44, rate: 0.0022 },
    { maxAge: 49, rate: 0.003 },
    { maxAge: 54, rate: 0.0039 },
    { maxAge: 59, rate: 0.0047 },
    { maxAge: 64, rate: 0.007 },
    { maxAge: 69, rate: 0.01 },
    { maxAge: 99, rate: 0.013 },
  ],
  /** Lowest monthly price per borrower. */
  monthlyFloor: 5,
} as const

export const LOAN_HYPOTHESES = [
  "Non-fumeur depuis plus de 2 ans, sans problème de santé particulier",
  "Garanties décès, PTIA, invalidité (IPT) et incapacité (ITT), celles qu'exige la banque pour une résidence principale",
  "Prêt assuré à 100 % (50 % par emprunteur à deux)",
  "Taux moyens du marché en délégation d'assurance, observés en 2026",
] as const

export function yearlyRate(age: number): number {
  const band = LOAN_SETTINGS.rateByAge.find((item) => age <= item.maxAge)
  return band?.rate ?? LOAN_SETTINGS.rateByAge[LOAN_SETTINGS.rateByAge.length - 1]?.rate ?? 0.01
}

/* ── Estimate ────────────────────────────────────────────────────── */

export type LoanEstimate = {
  /** Monthly price for the whole loan, in euros with cents. */
  monthly: number
  /** Monthly price of each borrower, in the order of the answers. */
  perBorrower: number[]
  /** Share of the loan covered on each borrower's head (1 alone, 0.5 each at two). */
  coverShare: number
  /** Monthly price times the months left. */
  totalCost: number
  years: number
}

const roundCents = (value: number) => Math.round(value * 100) / 100

export function estimateLoanInsurance(answers: LoanAnswers): LoanEstimate {
  const ages = answers.borrowers === "deux" ? [answers.age, answers.coAge] : [answers.age]
  const coverShare = 1 / ages.length
  const perBorrower = ages.map((age) =>
    roundCents(Math.max(LOAN_SETTINGS.monthlyFloor, (answers.amount * coverShare * yearlyRate(age)) / 12)),
  )
  const monthly = roundCents(perBorrower.reduce((sum, price) => sum + price, 0))
  return { monthly, perBorrower, coverShare, totalCost: Math.round(monthly * 12 * answers.years), years: answers.years }
}

const EURO = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })
const EURO_CENTS = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 })

export function formatEuro(value: number): string {
  return EURO.format(value)
}

/** "19,90 €" */
export function formatMonthly(value: number): string {
  return EURO_CENTS.format(value)
}

/** The answers as readable label / value rows, for the CRM and the sales email. */
export function loanSummary(answers: LoanAnswers): [label: string, value: string][] {
  const inProgress = answers.situation === "en-cours"
  return [
    ["Situation", LOAN_SITUATION_LABELS[answers.situation]],
    ["Emprunteurs", BORROWER_LABELS[answers.borrowers]],
    ["Âge", `${answers.age} ans`],
    ...(answers.borrowers === "deux" ? ([["Âge du co-emprunteur", `${answers.coAge} ans`]] satisfies [string, string][]) : []),
    [inProgress ? "Capital restant dû" : "Montant du prêt", formatEuro(answers.amount)],
    [inProgress ? "Durée restante" : "Durée du prêt", `${answers.years} ans`],
  ]
}
