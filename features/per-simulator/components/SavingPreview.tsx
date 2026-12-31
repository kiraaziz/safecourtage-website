"use client"

import { formatEuro, formatRate, PER_SETTINGS, type PerProjection } from "@/lib/per/simulation"

/** Same colours as the chart of the result: payments in gold, growth in violet. */
const PAID_COLOR = "#e0a100"
const GAINS_COLOR = "#6b2fb3"

/** Live estimate on the savings screen: capital at retirement, split into payments and potential gains. */
export function SavingPreview({ projection, age, retirementAge }: { projection: PerProjection; age: number; retirementAge: number }) {
  const { capital, totalPaid, gains } = projection
  const total = Math.max(1, totalPaid + gains)
  const paidShare = (totalPaid / total) * 100
  return (
    <section aria-live="polite" aria-label="Estimation de votre capital" className="rounded-[24px] border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold text-slate-text">Votre capital estimé à {retirementAge} ans</p>
        <p className="text-3xl font-extrabold text-violet tabular-nums sm:text-4xl">{formatEuro(capital)}</p>
      </div>

      <div
        className="mt-4 flex h-4 w-full gap-0.5 overflow-hidden"
        role="img"
        aria-label={`Versements ${formatEuro(totalPaid)}, gains potentiels ${formatEuro(gains)}`}
      >
        <div className={gains > 0 ? "h-full rounded-l-full" : "h-full rounded-full"} style={{ width: `${paidShare}%`, backgroundColor: PAID_COLOR }} />
        {gains > 0 && <div className="h-full flex-1 rounded-r-full" style={{ backgroundColor: GAINS_COLOR }} />}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="flex items-center gap-2 text-slate-text">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: PAID_COLOR }} aria-hidden />
            Total investi
          </dt>
          <dd className="mt-0.5 text-lg font-extrabold text-navy tabular-nums">{formatEuro(totalPaid)}</dd>
        </div>
        <div>
          <dt className="flex items-center gap-2 text-slate-text">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: GAINS_COLOR }} aria-hidden />
            Gains potentiels
          </dt>
          <dd className="mt-0.5 text-lg font-extrabold text-navy tabular-nums">{formatEuro(gains)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-slate-text">
        Simulation pour {age} ans, rendement annuel net de frais de {formatRate(PER_SETTINGS.annualReturn)} non garanti,
        avant fiscalité à la sortie.
      </p>
    </section>
  )
}
