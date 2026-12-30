"use client"

import { cn } from "cn"
import { Check, Loader2, Mail, Minus, Phone, PhoneCall, Sparkles } from "lucide-react"
import { formatMonthlyPrice, type SimulatedOffer } from "@/lib/fake-comparator"
import type { CoverageLevel } from "@/lib/quote/products"

const LEVEL_FILL: Record<CoverageLevel, string> = { eco: "w-1/4", moyen: "w-2/4", renforce: "w-3/4", max: "w-full" }

type OfferCardProps = {
  offer: SimulatedOffer
  // Legacy choose mode (used in ComparatorResults)
  pending?: boolean
  disabled?: boolean
  onChoose?: () => void
  // Action mode (used in FunnelOffersStep): call now, ask a callback, or get the quote by email
  phoneHref?: string
  onCallback?: () => void
  onEmail?: () => void
}

export function OfferCard({ offer, pending, disabled, onChoose, phoneHref, onCallback, onEmail }: OfferCardProps) {
  const isActionMode = !onChoose

  return (
    <article
      aria-labelledby={`offer-${offer.id}`}
      className={cn(
        "relative flex flex-col rounded-2xl border-2 bg-white p-4",
        offer.recommended ? "order-first border-cta shadow-lg shadow-cta/10 md:order-none md:-translate-y-1" : "border-border",
      )}
    >
      {offer.recommended && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-cta px-3 py-0.5 text-xs font-bold text-cta-foreground shadow-sm">
          <Sparkles className="size-3" aria-hidden />
          Recommandé
        </span>
      )}

      <h3 id={`offer-${offer.id}`} className="text-base font-bold text-navy">
        {offer.name}
      </h3>
      <p className="text-[11px] text-slate-text">{offer.tagline}</p>

      <p className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-extrabold tracking-tight text-navy">{formatMonthlyPrice(offer.monthlyPrice)}</span>
        <span className="text-xs font-medium text-slate-text">/mois*</span>
      </p>
      {offer.annualPrice !== undefined && (
        <p className="text-xs text-slate-text">soit {formatMonthlyPrice(offer.annualPrice)} / an</p>
      )}

      <ul className="mt-3 space-y-1.5">
        {offer.coverage.map((item) =>
          item.included === false ? (
            <li key={item.key} className="flex items-center justify-between gap-2 pb-1.5 text-xs text-slate-text">
              <span className="flex items-center gap-1.5">
                <Minus className="size-3.5 shrink-0" aria-hidden />
                {item.label}
              </span>
              <span>{item.display}</span>
            </li>
          ) : (
            <li key={item.key}>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 text-navy">
                  <Check className="size-3.5 shrink-0 text-success" aria-hidden />
                  {item.label}
                </span>
                <span className="font-bold text-success">{item.display}</span>
              </div>
              <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-success/10" aria-hidden>
                <div className={cn("h-full rounded-full bg-success", LEVEL_FILL[item.level])} />
              </div>
            </li>
          ),
        )}
      </ul>

      <ul className="mt-3 mb-3 space-y-1 border-t border-border pt-2.5">
        {offer.highlights.map((highlight) => (
          <li key={highlight} className="flex items-center gap-1.5 text-[11px] text-slate-text">
            <Check className="size-3 shrink-0 text-success" aria-hidden />
            {highlight}
          </li>
        ))}
      </ul>

      {isActionMode ? (
        <div className="mt-auto space-y-1.5">
          {phoneHref && (
            <a
              href={phoneHref}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-success px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-success/90"
            >
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-full bg-success opacity-60 animate-ping" aria-hidden />
              <Phone className="relative size-4 animate-bounce" aria-hidden />
              <span className="relative tracking-wide">01 89 71 18 76</span>
            </a>
          )}
          {onCallback && (
            <button
              type="button"
              onClick={onCallback}
              disabled={disabled}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-line bg-white px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-violet hover:text-violet disabled:cursor-not-allowed disabled:opacity-60"
            >
              <PhoneCall className="size-3.5" aria-hidden />
              Être rappelé gratuitement
            </button>
          )}
          {onEmail && (
            <button
              type="button"
              onClick={onEmail}
              disabled={disabled}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-text transition-colors hover:text-violet disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Mail className="size-3.5" aria-hidden />
              Recevoir mon devis par e-mail
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={onChoose}
          disabled={disabled}
          className={cn(
            "mt-auto inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-60",
            offer.recommended
              ? "bg-cta text-cta-foreground hover:bg-cta-hover focus-visible:ring-cta/40"
              : "border-2 border-violet text-violet hover:bg-violet hover:text-white focus-visible:ring-violet/30",
          )}
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Choisir cette formule
        </button>
      )}
    </article>
  )
}
