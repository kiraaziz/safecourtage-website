"use client"

import { Check, Pencil } from "lucide-react"
import { useEffect, useRef } from "react"
import { type AutoForm, maskBonus, maskPlate } from "@/lib/quote/auto"
import { AUTO_SCREENS, type AutoScreen, autoAnswerText } from "../auto-screens"
import { AUTO_SECTION_ITEMS, type AutoItemId, type AutoQuestionId } from "../questions"
import { activeAutoItem, type QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi; item: AutoItemId }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

function useAuto(funnel: QuoteFunnelApi, item: AutoItemId) {
  const { state, dispatch, pickAuto, confirmAuto } = funnel
  return {
    auto: state.auto,
    errors: state.errors,
    set: (patch: Partial<AutoForm>) => dispatch({ type: "setAuto", patch }),
    /** A tapped answer: saved, then the next question follows. */
    pick: (patch: Partial<AutoForm>) => pickAuto(item, { type: "setAuto", patch }),
    /** A typed answer: saved as soon as it is complete (`done`), else only stored. */
    type: (patch: Partial<AutoForm>, done: boolean) =>
      done ? confirmAuto(item, { type: "setAuto", patch }) : dispatch({ type: "setAuto", patch }),
  }
}

/**
 * A car step page: its questions one under the other. Answered ones fold into a summary line (with
 * "Modifier"); the question asked now follows as the page title, with its fields; the next ones appear
 * as the visitor answers, and the page scrolls down to each new question.
 */
export function AutoSection({ section, funnel }: { section: AutoQuestionId; funnel: QuoteFunnelApi }) {
  const { state, editAuto } = funnel
  const items = AUTO_SECTION_ITEMS[section]
  const active = activeAutoItem(state, section)
  const activeRef = useRef<HTMLDivElement>(null)
  const previous = useRef(active)

  // A new question opened (not on arrival on the page): bring it into view and focus its field.
  useEffect(() => {
    if (previous.current === active) return
    previous.current = active
    const block = activeRef.current
    if (!block) return
    block.scrollIntoView({ block: "start", behavior: "smooth" })
    block.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true })
  }, [active])

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const screen = AUTO_SCREENS[item]
        if (state.autoConfirmed.includes(item)) {
          return (
            <AnswerSummary
              key={item}
              label={screen.summary}
              answer={autoAnswerText(screen, state.auto, state.profile.postalCode)}
              onEdit={() => editAuto(item)}
            />
          )
        }
        if (item !== active) return null
        return (
          <div key={item} ref={activeRef} className={index > 0 ? "scroll-mt-32 pt-5" : "scroll-mt-32"}>
            <h2 className="mb-6 text-3xl leading-[1.05] font-extrabold sm:mb-8 sm:text-5xl">
              {/* non-breaking hyphen: "souhaitez-vous" never splits across lines */}
              {screen.title.replace(/-/g, "‑")}
            </h2>
            <AutoQuestion item={item} funnel={funnel} />
          </div>
        )
      })}
    </div>
  )
}

function AnswerSummary({ label, answer, onEdit }: { label: string; answer: string; onEdit: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
      <Check className="size-5 shrink-0 rounded-full bg-success/10 p-0.5 text-success" aria-hidden />
      <p className="min-w-0 flex-1 text-sm">
        <span className="block text-slate-text">{label}</span>
        <span className="block truncate font-semibold text-navy">{answer}</span>
      </p>
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Modifier : ${label}`}
        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-sm font-semibold text-violet transition-colors hover:bg-lavender focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none"
      >
        <Pencil className="size-3.5" aria-hidden />
        Modifier
      </button>
    </div>
  )
}

/** Renders the car question `item`. */
function AutoQuestion({ item, funnel }: Props) {
  const screen = AUTO_SCREENS[item]
  switch (screen.kind) {
    case "vehicle":
      return <VehicleScreen funnel={funnel} item={item} />
    case "choice":
      return <ChoiceScreen funnel={funnel} item={item} screen={screen} />
    case "age":
      return <AgeScreen funnel={funnel} item={item} />
    case "bonus":
      return <BonusScreen funnel={funnel} item={item} />
    case "postal":
      return <PostalScreen funnel={funnel} item={item} />
  }
}

/**
 * Question 1: three plain fields, all required: the plate, the make and the model, then "Continuer".
 * A brand picked on the ad's landing page fills its field.
 */
function VehicleScreen({ funnel, item }: Props) {
  const { auto, errors, set } = useAuto(funnel, item)
  return (
    <div className="max-w-xl space-y-4">
      <PlateField value={auto.plate} onChange={(plate) => set({ plate })} error={errors.plate} />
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


/** The twelve stars of the European band, on a circle. */
const EU_STARS = Array.from({ length: 12 }, (_, index) => {
  const angle = (index * Math.PI) / 6
  return { x: 10 + 6.5 * Math.sin(angle), y: 10 - 6.5 * Math.cos(angle) }
})

/** The plate as on the car: the blue European band with its "F", the label set in the border. */
function PlateField({ value, onChange, error }: { value: string; onChange: (plate: string) => void; error?: string }) {
  const describedBy = error ? "plate-error" : "plate-hint"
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
          aria-describedby={describedBy}
          aria-required
          className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 text-lg tracking-wide text-navy uppercase outline-none placeholder:tracking-normal placeholder:normal-case placeholder:text-slate-text/60"
        />
      </div>
      {error ? (
        <FieldError id="plate-error" message={error} />
      ) : (
        <p id="plate-hint" className="mt-1 text-xs text-slate-text">
          Requis
        </p>
      )}
    </div>
  )
}

function ChoiceScreen({ funnel, item, screen }: Props & { screen: Extract<AutoScreen, { kind: "choice" }> }) {
  const { auto, errors, set, pick } = useAuto(funnel, item)
  const { field, options } = screen
  return (
    <fieldset aria-describedby={errors[field] ? `${field}-error` : undefined}>
      <legend className="sr-only">{screen.title}</legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {options.map((option) => (
          <ChoiceCard
            key={option.value}
            size="sm"
            name={field}
            value={option.value}
            checked={auto[field] === option.value}
            onSelect={(value) => set({ [field]: value })}
            onPick={(value) => pick({ [field]: value })}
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

/** Two digits typed: saved, and the next question follows. */
function AgeScreen({ funnel, item }: Props) {
  const { auto, errors, type } = useAuto(funnel, item)
  return (
    <TextField
      id="age"
      label="Âge (en années)"
      inputMode="numeric"
      autoComplete="off"
      placeholder="Ex. 35"
      data-autofocus
      value={auto.age}
      onChange={(event) => {
        const age = digitsOnly(event.target.value, 2)
        type({ age }, age.length === 2)
      }}
      error={errors.age}
      className="max-w-40"
    />
  )
}

/** The bonus-malus coefficient: "085" is shown as "0,85"; "Continuer" saves it. */
function BonusScreen({ funnel, item }: Props) {
  const { auto, errors, set } = useAuto(funnel, item)
  return (
    <TextField
      id="bonus"
      label="Coefficient bonus-malus"
      inputMode="decimal"
      autoComplete="off"
      placeholder="Ex. 0,85"
      data-autofocus
      value={auto.bonus}
      onChange={(event) => set({ bonus: maskBonus(event.target.value) })}
      error={errors.bonus}
      className="max-w-64"
    />
  )
}

function PostalScreen({ funnel, item }: Props) {
  const { state, dispatch, confirmAuto } = funnel
  return (
    <TextField
      id="postalCode"
      label="Code postal"
      inputMode="numeric"
      autoComplete="postal-code"
      placeholder="Ex. 75008"
      data-autofocus
      value={state.profile.postalCode}
      onChange={(event) => {
        const value = digitsOnly(event.target.value, 5)
        const action = { type: "setProfile", field: "postalCode", value } as const
        // Five digits: saved, and the next question follows.
        if (value.length === 5) confirmAuto(item, action)
        else dispatch(action)
      }}
      error={state.errors.postalCode}
      className="max-w-64"
    />
  )
}
