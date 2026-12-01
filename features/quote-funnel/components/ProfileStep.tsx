"use client"

import type { ProfileForm, QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, TextField } from "./primitives"

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

export function ProfileStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, dispatch, product, needsSpouse } = funnel
  const set = (field: keyof ProfileForm, value: string) => dispatch({ type: "setProfile", field, value })

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
        <TextField
          id="birthYear"
          label={product.birthYearLabel}
          inputMode="numeric"
          autoComplete="bday-year"
          placeholder="Ex. 1985"
          value={state.profile.birthYear}
          onChange={(event) => set("birthYear", digitsOnly(event.target.value, 4))}
          error={state.errors.birthYear}
        />
        {needsSpouse && (
          <TextField
            id="spouseBirthYear"
            label="Année du conjoint"
            inputMode="numeric"
            placeholder="Ex. 1987"
            value={state.profile.spouseBirthYear}
            onChange={(event) => set("spouseBirthYear", digitsOnly(event.target.value, 4))}
            error={state.errors.spouseBirthYear}
          />
        )}
        <TextField
          id="postalCode"
          label="Code postal"
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="Ex. 75008"
          value={state.profile.postalCode}
          onChange={(event) => set("postalCode", digitsOnly(event.target.value, 5))}
          error={state.errors.postalCode}
        />
      </div>

      <fieldset aria-describedby={state.errors.regimeSocial ? "regimeSocial-error" : undefined}>
        <legend className="mb-2 text-xs font-semibold text-navy sm:text-sm">{product.situation.label}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          {product.situation.options.map((option) => (
            <ChoiceCard
              key={option.value}
              size="sm"
              name="regimeSocial"
              value={option.value}
              checked={state.profile.regimeSocial === option.value}
              onSelect={(value) => set("regimeSocial", value)}
              label={option.label}
            />
          ))}
        </div>
        <FieldError id="regimeSocial-error" message={state.errors.regimeSocial} />
      </fieldset>
    </div>
  )
}
