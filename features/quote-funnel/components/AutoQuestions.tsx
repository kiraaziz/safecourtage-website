"use client"

import { cn } from "cn"
import {
  AUTO_BRANDS,
  type AutoForm,
  BONUSES,
  CLAIMS,
  ENERGIES,
  FINANCINGS,
  FORMULAS,
  INSURED_HISTORY,
  MILEAGES,
  maskDate,
  maskPlate,
  PARKINGS,
  TERMINATIONS,
  TOP_BRANDS,
  USAGES,
  YES_NO,
} from "@/lib/quote/auto"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, OPTION_ICONS, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi }
type Option = { readonly value: string; readonly label: string; readonly description?: string }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

function useAuto(funnel: QuoteFunnelApi) {
  const { state, dispatch } = funnel
  const set = (patch: Partial<AutoForm>) => dispatch({ type: "setAuto", patch })
  return { auto: state.auto, errors: state.errors, set }
}

/** Compact single-choice pills: several of them fit on one screen. */
function ChipGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  className,
}: {
  name: keyof AutoForm
  legend: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
  error: string | undefined
  className?: string
}) {
  const errorId = `${name}-error`
  return (
    <fieldset aria-describedby={error ? errorId : undefined} className={className}>
      <legend className="mb-2 text-sm font-semibold text-navy">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value
          return (
            <label
              key={option.value}
              className={cn(
                "cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30",
                checked ? "border-violet bg-lavender text-violet" : "border-line bg-white text-navy hover:border-[#c9b0ee]",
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

export function AutoBrandQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  const isTop = (TOP_BRANDS as readonly string[]).includes(auto.brand)
  return (
    <div className="space-y-5">
      <fieldset aria-describedby={errors.brand ? "brand-error" : undefined}>
        <legend className="sr-only">Marque du véhicule</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {TOP_BRANDS.map((brand) => (
            <ChoiceCard
              key={brand}
              size="sm"
              name="brand"
              value={brand}
              checked={auto.brand === brand}
              onSelect={(value) => set({ brand: value })}
              onPick={(value) => funnel.choose({ type: "setAuto", patch: { brand: value } })}
              label={brand}
            />
          ))}
        </div>
      </fieldset>
      <div className="max-w-sm">
        <TextField
          id="brand"
          label="Autre marque"
          list="auto-brands"
          autoComplete="off"
          placeholder="Ex. Suzuki"
          value={isTop ? "" : auto.brand}
          onChange={(event) => set({ brand: event.target.value.slice(0, 40) })}
          error={errors.brand}
        />
        <datalist id="auto-brands">
          {AUTO_BRANDS.filter((brand) => !(TOP_BRANDS as readonly string[]).includes(brand)).map((brand) => (
            <option key={brand} value={brand} />
          ))}
        </datalist>
      </div>
    </div>
  )
}

export function AutoVehicleQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="max-w-xl space-y-5">
      <TextField
        id="model"
        label={`Modèle ${auto.brand}`}
        autoComplete="off"
        placeholder="Ex. Clio, 208, C3…"
        autoFocus
        value={auto.model}
        onChange={(event) => set({ model: event.target.value.slice(0, 60) })}
        error={errors.model}
      />
      <ChipGroup
        name="energy"
        legend="Énergie"
        options={ENERGIES}
        value={auto.energy}
        onChange={(energy) => set({ energy })}
        error={errors.energy}
      />
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:gap-4">
        <TextField
          id="firstRegistrationYear"
          label="Année de 1re mise en circulation"
          inputMode="numeric"
          placeholder="Ex. 2019"
          value={auto.firstRegistrationYear}
          onChange={(event) => set({ firstRegistrationYear: digitsOnly(event.target.value, 4) })}
          error={errors.firstRegistrationYear}
        />
        <TextField
          id="plate"
          label="Immatriculation (facultatif)"
          autoComplete="off"
          placeholder="Ex. AB-123-CD"
          value={auto.plate}
          autoCapitalize="characters"
          onChange={(event) => set({ plate: maskPlate(event.target.value) })}
          error={errors.plate}
        />
      </div>
      <p className="text-xs text-slate-text">
        L&apos;année figure en rubrique B de la carte grise. Avec l&apos;immatriculation, votre conseiller retrouve la
        version exacte du véhicule.
      </p>
    </div>
  )
}

export function AutoUsageQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="space-y-6">
      <fieldset aria-describedby={errors.usage ? "usage-error" : undefined}>
        <legend className="mb-2 text-sm font-semibold text-navy">Usage du véhicule</legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {USAGES.map((option) => (
            <ChoiceCard
              key={option.value}
              size="sm"
              name="usage"
              value={option.value}
              checked={auto.usage === option.value}
              onSelect={(usage) => set({ usage })}
              label={option.label}
              description={option.description}
            />
          ))}
        </div>
        <FieldError id="usage-error" message={errors.usage} />
      </fieldset>
      <ChipGroup
        name="mileage"
        legend="Kilomètres parcourus par an"
        options={MILEAGES}
        value={auto.mileage}
        onChange={(mileage) => set({ mileage })}
        error={errors.mileage}
      />
      <ChipGroup
        name="financing"
        legend="Financement"
        options={FINANCINGS}
        value={auto.financing}
        onChange={(financing) => set({ financing })}
        error={errors.financing}
      />
    </div>
  )
}

export function AutoParkingQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  const { state, dispatch } = funnel
  return (
    <div className="space-y-6">
      <ChipGroup
        name="parking"
        legend="Stationnement la nuit"
        options={PARKINGS}
        value={auto.parking}
        onChange={(parking) => set({ parking })}
        error={errors.parking}
      />
      <TextField
        id="postalCode"
        label="Code postal du lieu de stationnement"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="Ex. 75008"
        value={state.profile.postalCode}
        onChange={(event) =>
          dispatch({ type: "setProfile", field: "postalCode", value: digitsOnly(event.target.value, 5) })
        }
        error={errors.postalCode}
        className="max-w-64"
      />
    </div>
  )
}

export function AutoDriverQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="grid max-w-xl grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:gap-4">
      <TextField
        id="birthDate"
        label="Date de naissance"
        inputMode="numeric"
        autoComplete="bday"
        placeholder="JJ/MM/AAAA"
        autoFocus
        value={auto.birthDate}
        onChange={(event) => set({ birthDate: maskDate(event.target.value, true) })}
        error={errors.birthDate}
      />
      <TextField
        id="licenseDate"
        label="Permis B obtenu en"
        inputMode="numeric"
        placeholder="MM/AAAA"
        value={auto.licenseDate}
        onChange={(event) => set({ licenseDate: maskDate(event.target.value, false) })}
        error={errors.licenseDate}
      />
    </div>
  )
}

export function AutoHistoryQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="space-y-6">
      <ChipGroup
        name="bonus"
        legend="Votre bonus-malus actuel"
        options={BONUSES}
        value={auto.bonus}
        onChange={(bonus) => set({ bonus })}
        error={errors.bonus}
      />
      <ChipGroup
        name="insuredHistory"
        legend="Avez-vous été assuré ces 3 dernières années ?"
        options={INSURED_HISTORY}
        value={auto.insuredHistory}
        onChange={(insuredHistory) => set({ insuredHistory })}
        error={errors.insuredHistory}
      />
      <ChipGroup
        name="claims"
        legend="Sinistres déclarés ces 3 dernières années"
        options={CLAIMS}
        value={auto.claims}
        onChange={(claims) => set({ claims })}
        error={errors.claims}
      />
      <ChipGroup
        name="termination"
        legend="Un assureur a-t-il résilié votre contrat ces 3 dernières années ?"
        options={TERMINATIONS}
        value={auto.termination}
        onChange={(termination) => set({ termination })}
        error={errors.termination}
      />
      <ChipGroup
        name="licenseIssue"
        legend="Suspension ou annulation de permis ces 5 dernières années ?"
        options={YES_NO}
        value={auto.licenseIssue}
        onChange={(licenseIssue) => set({ licenseIssue })}
        error={errors.licenseIssue}
      />
    </div>
  )
}

export function AutoSecondaryQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="max-w-xl space-y-5">
      <ChipGroup
        name="secondaryDriver"
        legend="Un autre conducteur utilisera-t-il le véhicule régulièrement ?"
        options={YES_NO}
        value={auto.secondaryDriver}
        onChange={(secondaryDriver) => set({ secondaryDriver })}
        error={errors.secondaryDriver}
      />
      {auto.secondaryDriver === "oui" && (
        <div className="grid grid-cols-1 items-start gap-3 rounded-xl border border-border bg-lavender/40 p-3 sm:grid-cols-2 sm:gap-4">
          <TextField
            id="secondaryBirthDate"
            label="Sa date de naissance"
            inputMode="numeric"
            placeholder="JJ/MM/AAAA"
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
      )}
    </div>
  )
}

export function AutoFormulaQuestion({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <fieldset aria-describedby={errors.formula ? "formula-error" : undefined}>
      <legend className="sr-only">Formule souhaitée</legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {FORMULAS.map((option) => (
          <ChoiceCard
            key={option.value}
            name="formula"
            value={option.value}
            checked={auto.formula === option.value}
            onSelect={(formula) => set({ formula })}
            label={option.label}
            description={option.description}
            icon={OPTION_ICONS.shield}
          />
        ))}
      </div>
      <FieldError id="formula-error" message={errors.formula} />
    </fieldset>
  )
}
