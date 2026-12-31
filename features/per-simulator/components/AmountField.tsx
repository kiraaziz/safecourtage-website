"use client"

import type { ReactNode } from "react"
import { FieldError, FieldLabel } from "@/features/quote-funnel/components/primitives"

/** Digits grouped by thousands for display ("42500" → "42 500"). */
function groupDigits(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
}

/** A euro amount typed in a field: keeps only digits, shows them grouped, with a unit inside the field. */
export function AmountField({
  id,
  label,
  value,
  onChange,
  unit,
  maxDigits,
  placeholder,
  hint,
  error,
  autoFocus,
  autoFocusOnEnter,
}: {
  id: string
  label: ReactNode
  /** Digits only. */
  value: string
  onChange: (digits: string) => void
  unit: string
  maxDigits: number
  placeholder?: string
  hint?: ReactNode
  error?: string
  /** Focus on mount (the field appears on the visitor's own tap). */
  autoFocus?: boolean
  /** Focused by the simulator when its screen opens. */
  autoFocusOnEnter?: boolean
}) {
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(" ") || undefined
  return (
    <div className="max-w-sm">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="relative">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          // biome-ignore lint/a11y/noAutofocus: only set when the field appears on the visitor's own tap
          autoFocus={autoFocus}
          data-autofocus={autoFocusOnEnter ? "" : undefined}
          value={groupDigits(value)}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, maxDigits))}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="h-13 w-full rounded-2xl border-[1.5px] border-input bg-white pr-20 pl-4 text-base text-navy outline-none transition placeholder:text-slate-text/60 focus-visible:border-violet focus-visible:ring-3 focus-visible:ring-violet/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15"
        />
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-slate-text">{unit}</span>
      </div>
      {hint && !error && (
        <p id={hintId} className="mt-1 text-xs text-slate-text sm:text-sm">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  )
}
