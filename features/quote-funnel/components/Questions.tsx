"use client"

import { INSURANCE_TYPES, PRODUCTS } from "@/lib/quote/products"
import type { ProfileForm, QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, OPTION_ICONS, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

export function ProductQuestion({ funnel }: Props) {
  const { state, dispatch, choose } = funnel
  return (
    <fieldset>
      <legend className="sr-only">Type d'assurance</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {INSURANCE_TYPES.map((type) => {
          const item = PRODUCTS[type]
          return (
            <ChoiceCard
              key={type}
              name="insuranceType"
              value={type}
              checked={state.productChosen && state.insuranceType === type}
              onSelect={() => dispatch({ type: "setInsuranceType", value: type })}
              onPick={() => choose({ type: "setInsuranceType", value: type })}
              label={item.label}
              icon={OPTION_ICONS[item.icon]}
              // 5 products: the odd last card fills its row.
              className="odd:last:col-span-2"
            />
          )
        })}
      </div>
    </fieldset>
  )
}

export function SubjectQuestion({ funnel }: Props) {
  const { state, dispatch, product, choose } = funnel
  return (
    <fieldset aria-describedby={state.errors.beneficiaries ? "beneficiaries-error" : undefined}>
      <legend className="sr-only">{product.subject.title}</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {product.subject.options.map((option) => (
          <ChoiceCard
            key={option.value}
            name="beneficiaries"
            value={option.value}
            checked={state.beneficiaries === option.value}
            onSelect={(value) => dispatch({ type: "setBeneficiaries", value })}
            onPick={(value) => choose({ type: "setBeneficiaries", value })}
            label={option.label}
            icon={OPTION_ICONS[option.icon]}
          />
        ))}
      </div>
      <FieldError id="beneficiaries-error" message={state.errors.beneficiaries} />
    </fieldset>
  )
}

export function BirthQuestion({ funnel }: Props) {
  const { state, dispatch, product, needsSpouse } = funnel
  const set = (field: keyof ProfileForm, value: string) => dispatch({ type: "setProfile", field, value })
  return (
    <div className="grid max-w-md grid-cols-2 items-start gap-3 sm:gap-4">
      <TextField
        id="birthYear"
        label={needsSpouse ? "Vous" : product.birthYearLabel}
        inputMode="numeric"
        autoComplete="bday-year"
        placeholder="Ex. 1985"
        autoFocus
        value={state.profile.birthYear}
        onChange={(event) => set("birthYear", digitsOnly(event.target.value, 4))}
        error={state.errors.birthYear}
        className={needsSpouse ? undefined : "col-span-2 sm:col-span-1"}
      />
      {needsSpouse && (
        <TextField
          id="spouseBirthYear"
          label="Votre conjoint(e)"
          inputMode="numeric"
          placeholder="Ex. 1987"
          value={state.profile.spouseBirthYear}
          onChange={(event) => set("spouseBirthYear", digitsOnly(event.target.value, 4))}
          error={state.errors.spouseBirthYear}
        />
      )}
    </div>
  )
}

export function SituationQuestion({ funnel }: Props) {
  const { state, dispatch, product, choose } = funnel
  return (
    <fieldset aria-describedby={state.errors.regimeSocial ? "regimeSocial-error" : undefined}>
      <legend className="sr-only">{product.situation.label}</legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {product.situation.options.map((option) => (
          <ChoiceCard
            key={option.value}
            size="sm"
            name="regimeSocial"
            value={option.value}
            checked={state.profile.regimeSocial === option.value}
            onSelect={(value) => dispatch({ type: "setProfile", field: "regimeSocial", value })}
            onPick={(value) => choose({ type: "setProfile", field: "regimeSocial", value })}
            label={option.label}
          />
        ))}
      </div>
      <FieldError id="regimeSocial-error" message={state.errors.regimeSocial} />
    </fieldset>
  )
}

export function PostalQuestion({ funnel }: Props) {
  const { state, dispatch } = funnel
  return (
    <TextField
      id="postalCode"
      label="Code postal"
      inputMode="numeric"
      autoComplete="postal-code"
      placeholder="Ex. 75008"
      autoFocus
      value={state.profile.postalCode}
      onChange={(event) =>
        dispatch({ type: "setProfile", field: "postalCode", value: digitsOnly(event.target.value, 5) })
      }
      error={state.errors.postalCode}
      className="max-w-56"
    />
  )
}
