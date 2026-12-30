"use client"

import { cn } from "cn"
import { Car, CarFront, Gauge, Gem, type LucideIcon, Luggage, Mountain } from "lucide-react"
import { type AutoForm, BONUS_UNKNOWN, maskBonus, maskPlate, VEHICLE_CATEGORIES, type VehicleCategory } from "@/lib/quote/auto"
import { AUTO_SCREENS, type AutoScreen } from "../auto-screens"
import { AUTO_SECTION_ITEMS, type AutoItemId, type AutoQuestionId } from "../questions"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

function useAuto(funnel: QuoteFunnelApi) {
  const { state, dispatch } = funnel
  return {
    auto: state.auto,
    errors: state.errors,
    set: (patch: Partial<AutoForm>) => dispatch({ type: "setAuto", patch }),
  }
}

/**
 * A car step page: all its questions at once, on a two-column grid (typed fields side by side, card
 * questions across the full width); "Continuer" checks them all. A page of one question has it as
 * the page title.
 */
/** Questions laid across both grid columns: cards, and the coefficient with its "Je ne sais pas". */
const FULL_WIDTH: ReadonlySet<AutoScreen["kind"]> = new Set(["choice", "bonus"])

export function AutoSection({ section, funnel }: { section: AutoQuestionId; funnel: QuoteFunnelApi }) {
  const items = AUTO_SECTION_ITEMS[section]
  const [only] = items
  if (items.length === 1 && only) return <AutoQuestion item={only} funnel={funnel} />
  return (
    <div className="grid max-w-xl grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item} className={FULL_WIDTH.has(AUTO_SCREENS[item].kind) ? "sm:col-span-2" : undefined}>
          <AutoQuestion item={item} funnel={funnel} />
        </div>
      ))}
    </div>
  )
}

/** Renders the car question `item`. */
function AutoQuestion({ item, funnel }: Props & { item: AutoItemId }) {
  const screen = AUTO_SCREENS[item]
  switch (screen.kind) {
    case "category":
      return <CategoryScreen funnel={funnel} />
    case "vehicle":
      return <VehicleScreen funnel={funnel} />
    case "choice":
      return <ChoiceScreen funnel={funnel} screen={screen} />
    case "age":
      return <AgeScreen funnel={funnel} />
    case "bonus":
      return <BonusScreen funnel={funnel} />
    case "postal":
      return <PostalScreen funnel={funnel} />
  }
}

/**
 * Question 1: three plain fields, all required: the plate, the make and the model, then "Continuer".
 * A brand picked on the ad's landing page fills its field.
 */
function VehicleScreen({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <div className="max-w-xl space-y-4">
      <PlateField value={auto.plate} onChange={(plate) => set({ plate })} error={errors.plate} />
      <p className="flex items-center gap-3 text-sm font-semibold text-slate-text" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        ou
        <span className="h-px flex-1 bg-line" />
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          id="brand"
          label="Marque"
          autoComplete="off"
          placeholder="Ex. Peugeot"
          value={auto.brand}
          onChange={(event) => set({ brand: event.target.value.slice(0, 40) })}
          error={errors.brand}
        />
        <TextField
          id="model"
          label="Modèle"
          autoComplete="off"
          placeholder="Ex. 208"
          value={auto.model}
          onChange={(event) => set({ model: event.target.value.slice(0, 60) })}
          error={errors.model}
        />
      </div>
    </div>
  )
}


const CATEGORY_ICONS: Record<VehicleCategory, LucideIcon> = {
  "petite-citadine": Car,
  citadine: CarFront,
  compacte: Luggage,
  suv: Mountain,
  premium: Gem,
  sportive: Gauge,
}

/** The vehicle type: big cards, a tap answers and moves on (keyboard arrows only select). */
function CategoryScreen({ funnel }: Props) {
  const { state, dispatch, choose } = funnel
  const { category } = state.auto
  const error = state.errors.category
  return (
    <fieldset aria-describedby={error ? "category-error" : undefined}>
      <legend className="sr-only">Type de véhicule</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {VEHICLE_CATEGORIES.map((option) => (
          <ChoiceCard
            key={option.value}
            name="category"
            value={option.value}
            checked={category === option.value}
            onSelect={(value) => dispatch({ type: "setAuto", patch: { category: value } })}
            onPick={(value) => choose({ type: "setAuto", patch: { category: value } })}
            label={option.label}
            description={option.description}
            icon={CATEGORY_ICONS[option.value]}
          />
        ))}
      </div>
      <FieldError id="category-error" message={error} />
    </fieldset>
  )
}

/** The twelve stars of the European band, on a circle. */
const EU_STARS = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * Math.PI) / 6
  // Rounded: the server and the browser must print the same numbers.
  return { x: (10 + 6.5 * Math.sin(angle)).toFixed(2), y: (10 - 6.5 * Math.cos(angle)).toFixed(2) }
})

/** The plate as on the car: the blue European band with its "F", the label set in the border. */
function PlateField({ value, onChange, error }: { value: string; onChange: (plate: string) => void; error?: string }) {
  return (
    <div className="max-w-md">
      <div className="relative flex h-16 items-stretch rounded-xl border-[1.5px] border-navy/70 bg-white transition focus-within:border-violet focus-within:ring-3 focus-within:ring-violet/20 has-[[aria-invalid=true]]:border-destructive">
        <label
          htmlFor="plate"
          className="absolute -top-2.5 left-14 bg-white px-1.5 text-xs font-medium text-navy sm:text-sm sm:leading-none"
        >
          Numéro d'immatriculation
        </label>
        <div
          aria-hidden
          className="m-1.5 flex w-9 shrink-0 flex-col items-center justify-center gap-1 rounded-md bg-[#003399] text-white"
        >
          <svg viewBox="0 0 20 20" className="size-5" role="presentation">
            {EU_STARS.map((star) => (
              <circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r="1.1" fill="#ffcc00" />
            ))}
          </svg>
          <span className="text-sm leading-none font-bold">F</span>
        </div>
        <input
          id="plate"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="1234 AA 42 ou AA-123-AA"
          data-autofocus
          value={value}
          onChange={(event) => onChange(maskPlate(event.target.value))}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "plate-error" : undefined}
          className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-lg tracking-wide text-navy uppercase outline-none placeholder:tracking-normal placeholder:normal-case placeholder:text-slate-text/60"
        />
      </div>
      <FieldError id="plate-error" message={error} />
    </div>
  )
}

function ChoiceScreen({ funnel, screen }: Props & { screen: Extract<AutoScreen, { kind: "choice" }> }) {
  const { auto, errors, set } = useAuto(funnel)
  const { field, options } = screen
  return (
    <fieldset aria-describedby={errors[field] ? `${field}-error` : undefined}>
      <legend className="mb-1 block text-xs font-semibold text-navy sm:text-sm">{screen.title}</legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            size="sm"
            name={field}
            value={option.value}
            checked={auto[field] === option.value}
            onSelect={(value) => set({ [field]: value })}
            onPick={(value) => set({ [field]: value })}
            label={option.label}
            description={option.description}
            describeOnMobile
          />
        ))}
      </div>
      <FieldError id={`${field}-error`} message={errors[field]} />
    </fieldset>
  )
}

function AgeScreen({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  return (
    <TextField
      id="age"
      label="Âge (en années)"
      inputMode="numeric"
      autoComplete="off"
      placeholder="Ex. 35"
      value={auto.age}
      onChange={(event) => set({ age: digitsOnly(event.target.value, 2) })}
      error={errors.age}
    />
  )
}

/** The bonus-malus coefficient ("085" is shown as "0,85"), or "Je ne sais pas" beside it. */
function BonusScreen({ funnel }: Props) {
  const { auto, errors, set } = useAuto(funnel)
  const unknown = auto.bonus === BONUS_UNKNOWN
  return (
    <div className="grid grid-cols-2 items-start gap-x-4">
      <TextField
        id="bonus"
        label="Coefficient bonus-malus"
        inputMode="decimal"
        autoComplete="off"
        placeholder="Ex. 0,85"
        value={unknown ? "" : auto.bonus}
        onChange={(event) => set({ bonus: maskBonus(event.target.value) })}
        error={errors.bonus}
      />
      <button
        type="button"
        aria-pressed={unknown}
        onClick={() => set({ bonus: unknown ? "" : BONUS_UNKNOWN })}
        className={cn(
          "mt-5 h-13 rounded-2xl border-2 px-4 text-sm font-semibold text-navy outline-none transition-colors focus-visible:ring-3 focus-visible:ring-sun sm:mt-6 sm:text-base",
          unknown ? "border-violet bg-lavender" : "border-line bg-white hover:border-[#c9b0ee]",
        )}
      >
        Je ne sais pas
      </button>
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
      value={state.profile.postalCode}
      onChange={(event) =>
        dispatch({ type: "setProfile", field: "postalCode", value: digitsOnly(event.target.value, 5) })
      }
      error={state.errors.postalCode}
    />
  )
}
