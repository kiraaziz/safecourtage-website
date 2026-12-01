"use client"

import { cn } from "cn"
import { Check, Loader2, Sparkles } from "lucide-react"
import { formatMonthlyPrice, type SimulatedOffer } from "@/lib/fake-comparator"
import type { CoverageLevel } from "@/lib/quote/products"

const LEVEL_FILL: Record<CoverageLevel, string> = { eco: "w-1/4", moyen: "w-2/4", renforce: "w-3/4", max: "w-full" }

type OfferCardProps = {
  offer: SimulatedOffer
  pending: boolean
  disabled: boolean
  onChoose: () => void
}

export function OfferCard({ offer, pending, disabled, onChoose }: OfferCardProps) {
  return (
    <article
      aria-labelledby={`offer-${offer.id}`}
      className={cn(
        "relative flex flex-col rounded-3xl border-2 bg-white p-5 sm:p-6",
        offer.recommended ? "order-first border-cta shadow-xl shadow-cta/10 md:order-none md:-translate-y-2" : "border-border",
      )}
    >
      {offer.recommended && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-cta px-3 py-1 text-xs font-bold text-cta-foreground shadow-sm">
          <Sparkles className="size-3.5" aria-hidden />
          Recommandé
        </span>
      )}
      <h3 id={`offer-${offer.id}`} className="text-lg font-bold text-navy">
        {offer.name}
      </h3>
      <p className="text-xs text-slate-text">{offer.tagline}</p>

      <p className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-extrabold tracking-tight text-navy">{formatMonthlyPrice(offer.monthlyPrice)}</span>
        <span className="text-sm font-medium text-slate-text">/mois*</span>
      </p>

      <ul className="mt-4 space-y-2.5">
        {offer.coverage.map((item) => (
          <li key={item.key}>
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="flex items-center gap-2 text-navy">
                <Check className="size-4 shrink-0 text-success" aria-hidden />
                {item.label}
              </span>
              <span className="font-bold text-success">{item.display}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-success/10" aria-hidden>
              <div className={cn("h-full rounded-full bg-success", LEVEL_FILL[item.level])} />
            </div>
          </li>
        ))}
      </ul>

      <ul className="mt-4 mb-5 space-y-1.5 border-t border-border pt-3">
        {offer.highlights.map((highlight) => (
          <li key={highlight} className="flex items-center gap-2 text-xs text-slate-text">
            <Check className="size-3.5 shrink-0 text-success" aria-hidden />
            {highlight}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onChoose}
        disabled={disabled}
        className={cn(
          "mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-60",
          offer.recommended
            ? "bg-cta text-cta-foreground hover:bg-cta-hover focus-visible:ring-cta/40"
            : "border-2 border-violet text-violet hover:bg-violet hover:text-white focus-visible:ring-violet/30",
        )}
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        Choisir cette formule
      </button>
    </article>
  )
}
