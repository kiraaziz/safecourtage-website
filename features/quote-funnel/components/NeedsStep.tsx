"use client"

import { cn } from "cn"
import { Check } from "lucide-react"
import { COVERAGE_LEVEL_LABELS, COVERAGE_LEVELS, coverageLevelDisplay } from "@/lib/quote/products"
import type { QuoteFunnelApi } from "../use-quote-funnel"

export function NeedsStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, dispatch, product } = funnel

  return (
    <div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {product.coverage.map((category) => {
          const current = state.coverageNeeds[category.key] ?? "moyen"
          return (
            <fieldset key={category.key} className="rounded-2xl border border-border bg-white p-3 sm:p-4">
              <legend className="sr-only">{category.label}</legend>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">{category.label}</p>
                  <p className="hidden truncate text-xs text-slate-text sm:block">{category.description}</p>
                </div>
                <span className="shrink-0 text-sm font-bold text-success">{coverageLevelDisplay(product, category, current)}</span>
              </div>
              <div className="grid grid-cols-4 gap-1 rounded-full bg-lavender p-1">
                {COVERAGE_LEVELS.map((level) => {
                  const checked = current === level
                  return (
                    <label
                      key={level}
                      className={cn(
                        "cursor-pointer rounded-full py-1.5 text-center text-xs font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-violet/40 sm:text-sm",
                        checked ? "bg-violet text-white shadow-sm" : "text-slate-text hover:text-violet",
                      )}
                    >
                      <input
                        type="radio"
                        name={`coverage-${category.key}`}
                        value={level}
                        checked={checked}
                        onChange={() => dispatch({ type: "setCoverage", key: category.key, value: level })}
                        className="sr-only"
                      />
                      {COVERAGE_LEVEL_LABELS[level]}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )
        })}
      </div>

      {product.extras && product.extras.length > 0 && (
        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-semibold text-navy">
            Options <span className="font-normal text-slate-text">(facultatif)</span>
          </legend>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {product.extras.map((extra) => {
              const checked = state.extras.includes(extra.key)
              return (
                <label
                  key={extra.key}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl border bg-white p-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-violet/40 sm:p-4",
                    checked ? "border-violet bg-lavender" : "border-border hover:border-violet/40",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => dispatch({ type: "toggleExtra", key: extra.key })}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                      checked ? "border-violet bg-violet text-white" : "border-slate-text/40 bg-white",
                    )}
                  >
                    {checked && <Check className="size-3.5" strokeWidth={3.5} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-navy">{extra.label}</span>
                    <span className="block truncate text-xs text-slate-text">{extra.description}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      )}
    </div>
  )
}
