"use client"

import { cn } from "cn"
import { INSURANCE_TYPES, PRODUCTS } from "@/lib/quote/products"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, OPTION_ICONS } from "./primitives"

export function SubjectStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, dispatch, product } = funnel

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* min-w-0: fieldsets default to min-width:min-content and would widen the card */}
      <fieldset className="min-w-0">
        <legend className="mb-2 text-[11px] font-semibold tracking-wide text-slate-text uppercase sm:text-xs">
          Type d'assurance
        </legend>
        {/* Fixed 4-column grid: always fits the screen, never scrolls sideways */}
        <div className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
          {INSURANCE_TYPES.map((type) => {
            const item = PRODUCTS[type]
            const Icon = OPTION_ICONS[item.icon]
            const checked = state.insuranceType === type
            return (
              <label
                key={type}
                className={cn(
                  "flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border px-1 py-2 text-center text-[11px] leading-tight font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:py-2 sm:text-sm",
                  checked
                    ? "border-violet bg-violet text-white"
                    : "border-border bg-white text-navy hover:border-violet/40 hover:bg-lavender",
                )}
              >
                <input
                  type="radio"
                  name="insuranceType"
                  value={type}
                  checked={checked}
                  onChange={() => dispatch({ type: "setInsuranceType", value: type })}
                  className="sr-only"
                />
                <Icon className="size-4 shrink-0" aria-hidden />
                <span className="w-full break-words sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="min-w-0" aria-describedby={state.errors.beneficiaries ? "beneficiaries-error" : undefined}>
        <legend className="sr-only">{product.subject.title}</legend>
        <p className="mb-3 hidden text-sm text-slate-text sm:block">{product.subject.subtitle}</p>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4">
          {product.subject.options.map((option) => (
            <ChoiceCard
              key={option.value}
              name="beneficiaries"
              value={option.value}
              checked={state.beneficiaries === option.value}
              onSelect={(value) => dispatch({ type: "setBeneficiaries", value })}
              label={option.label}
              description={option.description}
              icon={OPTION_ICONS[option.icon]}
            />
          ))}
        </div>
        <FieldError id="beneficiaries-error" message={state.errors.beneficiaries} />
      </fieldset>
    </div>
  )
}
