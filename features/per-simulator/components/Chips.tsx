"use client"

import { cn } from "cn"
import { FieldError } from "@/features/quote-funnel/components/primitives"

type ChipsProps = {
  name: string
  label: string
  value: string
  onChange: (value: string) => void
  options: readonly { value: string; label: string }[]
  error?: string
  /** Taller pills, for the main answer of a screen. */
  large?: boolean
}

/** A row of pill-shaped radios: native inputs, so keyboard and screen readers work as usual. */
export function Chips({ name, label, value, onChange, options, error, large = false }: ChipsProps) {
  const errorId = `${name}-error`
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-1 block text-xs font-semibold text-navy sm:text-sm">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value
          return (
            <label
              key={option.value}
              className={cn(
                "inline-flex cursor-pointer items-center justify-center rounded-full border-2 bg-white px-4 font-semibold text-navy transition-colors has-focus-visible:ring-3 has-focus-visible:ring-sun",
                large ? "h-13 min-w-24 text-base" : "h-11 min-w-12 text-sm",
                checked ? "border-violet bg-lavender text-violet" : "border-line hover:border-[#c9b0ee]",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          )
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  )
}
