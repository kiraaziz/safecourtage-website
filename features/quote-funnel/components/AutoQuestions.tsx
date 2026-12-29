"use client"

import { cn } from "cn"
import {
  AUTO_BRANDS,
  type AutoForm,
  maskDate,
  maskPlate,
  POPULAR_MODELS,
  TOP_BRANDS,
} from "@/lib/quote/auto"
import { AUTO_SCREENS, type AutoField, type AutoScreen } from "../auto-screens"
import type { AutoQuestionId } from "../questions"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, OPTION_ICONS, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

const FORMATS = {
  year: { mask: (value: string) => digitsOnly(value, 4), inputMode: "numeric" },
  plate: { mask: maskPlate, inputMode: "text" },
  date: { mask: (value: string) => maskDate(value, true), inputMode: "numeric" },
  month: { mask: (value: string) => maskDate(value, false), inputMode: "numeric" },
} as const

function useAuto(funnel: QuoteFunnelApi) {
  const { state, dispatch, choose } = funnel
  return {
    auto: state.auto,
    errors: state.errors,
    set: (patch: Partial<AutoForm>) => dispatch({ type: "setAuto", patch }),
    /** Answer and move on to the next screen. */
    pick: (patch: Partial<AutoForm>) => choose({ type: "setAuto", patch }),
  }
}

/** Renders the car screen of `question`: a single question, most of them answered in one tap. */
export function AutoQuestion({ question, funnel }: Props & { question: AutoQuestionId }) {
  const screen = AUTO_SCREENS[question]
  switch (screen.kind) {
    case "brand":
      return <BrandScreen funnel={funnel} />
    case "model":
      return <ModelScreen funnel={funnel} />
    case "choice":
      return <ChoiceScreen funnel={funnel} screen={screen} />
    case "text":
      return <TextScreen funnel={funnel} screen={screen} />
    case "postal":
      return <PostalScreen funnel={funnel} />
    case "secondaryDates":
      return <SecondaryDatesScreen funnel={funnel} />
  }
}

/** Tap cards plus a free-text field for anything not listed. */
function PickOrType({
  name,
  legend,
  options,
  value,
  onPick,
  onType,
  inputLabel,
  placeholder,
  error,
  listId,
  suggestions,
}: {
  name: AutoField
  legend: string
  options: readonly string[]
  value: string
  onPick: (value: string) => void
  onType: (value: string) => void
  inputLabel: string
  placeholder: string
  error: string | undefined
  listId?: string
  suggestions?: readonly string[]
}) {
  const typed = options.includes(value) ? "" : value
  return (
    <div className="space-y-5">
      {options.length > 0 && (
        <fieldset>
          <legend className="sr-only">{legend}</legend>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {options.map((option) => (
              <ChoiceCard
                key={option}
                size="sm"
                name={name}
                value={option}
                checked={value === option}
                onSelect={onType}
                onPick={onPick}
                label={option}
              />
            ))}
          </div>
        </fieldset>
      )}
      <div className="max-w-sm">
        <TextField
          id={name}
          label={inputLabel}
          list={listId}
          autoComplete="off"
          placeholder={placeholder}
          data-autofocus={options.length === 0 || undefined}
          value={typed}
          onChange={(event) => onType(event.target.value.slice(0, 60))}
          error={error}
        />
        {listId && suggestions && (
          <datalist id={listId}>
            {suggestions.map((suggestion) => (
              <option key={suggestion} value={suggestion} />
            ))}
          </datalist>
        )}
      </div>
    </div>
  )
}

function BrandScreen({ funnel }: Props) {
  const { auto, errors, set, pick } = useAuto(funnel)
  const brands: readonly string[] = TOP_BRANDS
  return (
    <PickOrType
      name="brand"
      legend="Marque du véhicule"
      options={brands}
      value={auto.brand}
      // A new brand makes the model typed for the previous one meaningless.
      onPick={(brand) => pick(brand === auto.brand ? { brand } : { brand, model: "" })}
      onType={(brand) => set({ brand, model: "" })}
      inputLabel="Autre marque"
      placeholder="Ex. Suzuki"
      error={errors.brand}
      listId="auto-brands"
      suggestions={AUTO_BRANDS.filter((brand) => !brands.includes(brand))}
    />
  )
}

function ModelScreen({ funnel }: Props) {
  const { auto, errors, set, pick } = useAuto(funnel)
  const models = POPULAR_MODELS[auto.brand as keyof typeof POPULAR_MODELS] ?? []
  return (
    <PickOrType
      name="model"
      legend={`Modèle ${auto.brand}`}
      options={models}
      value={auto.model}
      onPick={(model) => pick({ model })}
      onType={(model) => set({ model })}
      inputLabel={models.length > 0 ? "Autre modèle" : "Modèle"}
      placeholder="Saisissez le modèle"
      error={errors.model}
    />
  )
}

function ChoiceScreen({ funnel, screen }: Props & { screen: Extract<AutoScreen, { kind: "choice" }> }) {
  const { auto, errors, set, pick } = useAuto(funnel)
  const { field, options, cards } = screen
  const patchFor = (value: string): Partial<AutoForm> => {
    const patch: Partial<AutoForm> = { [field]: value }
    if (value === "non") for (const cleared of screen.clearOnNo ?? []) patch[cleared] = ""
    return patch
  }
  const twoOptions = options.length === 2
  return (
    <fieldset aria-describedby={errors[field] ? `${field}-error` : undefined}>
      <legend className="sr-only">{typeof screen.title === "string" ? screen.title : field}</legend>
      <div
        className={cn(
          "grid gap-2.5 sm:gap-3",
          cards ? "grid-cols-1 sm:grid-cols-3" : twoOptions ? "max-w-md grid-cols-2" : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            size={cards ? "lg" : "sm"}
            name={field}
            value={option.value}
            checked={auto[field] === option.value}
            onSelect={(value) => set(patchFor(value))}
            onPick={(value) => pick(patchFor(value))}
            label={option.label}
            description={option.description}
            describeOnMobile
            icon={cards ? OPTION_ICONS.shield : undefined}
          />
        ))}
      </div>
      <FieldError id={`${field}-error`} message={errors[field]} />
    </fieldset>
  )
}

function TextScreen({ funnel, screen }: Props & { screen: Extract<AutoScreen, { kind: "text" }> }) {
  const { auto, errors, set } = useAuto(funnel)
  const format = FORMATS[screen.format]
  return (
    <div className="max-w-sm">
      <TextField
        id={screen.field}
        label={screen.label}
        inputMode={format.inputMode}
        autoComplete={screen.format === "date" ? "bday" : "off"}
        autoCapitalize={screen.format === "plate" ? "characters" : undefined}
        placeholder={screen.placeholder}
        data-autofocus
        value={auto[screen.field]}
        onChange={(event) => set({ [screen.field]: format.mask(event.target.value) })}
        error={errors[screen.field]}
      />
      {screen.hint && <p className="mt-2 text-sm text-slate-text">{screen.hint}</p>}
    </div>
  )
}

function PostalScreen({ funnel }: Props) {
  const { state, dispatch } = funnel
  return (
    <TextField
      id="postalCode"
      label="Code postal"
      inputMode="numeric"
      autoComplete="postal-code"
      placeholder="Ex. 75008"
      data-autofocus
      value={state.profile.postalCode}
      onChange={(event) =>
        dispatch({ type: "setProfile", field: "postalCode", value: digitsOnly(event.target.value, 5) })
      }
      error={state.errors.postalCode}
      className="max-w-64"
    />
  )
}

function SecondaryDatesScreen({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="grid max-w-xl grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:gap-4">
      <TextField
        id="secondaryBirthDate"
        label="Sa date de naissance"
        inputMode="numeric"
        placeholder="JJ/MM/AAAA"
        data-autofocus
        value={auto.secondaryBirthDate}
        onChange={(event) => set({ secondaryBirthDate: maskDate(event.target.value, true) })}
        error={errors.secondaryBirthDate}
      />
      <TextField
        id="secondaryLicenseDate"
        label="Son permis B obtenu en"
        inputMode="numeric"
        placeholder="MM/AAAA"
        value={auto.secondaryLicenseDate}
        onChange={(event) => set({ secondaryLicenseDate: maskDate(event.target.value, false) })}
        error={errors.secondaryLicenseDate}
      />
    </div>
  )
}
