"use client"

import { Check, Pencil } from "lucide-react"
import { useEffect, useRef } from "react"
import { type AutoForm, isCompleteSivPlate, maskPlate } from "@/lib/quote/auto"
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
 * "Modifier"), the question asked now is open, the next ones appear as the visitor answers; the page
 * scrolls down to each new question.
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
      {items.map((item) => {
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
          <div key={item} ref={activeRef} className="scroll-mt-32 rounded-2xl border-2 border-violet/20 bg-white p-4 sm:p-6">
            <h3 className="text-xl leading-tight font-extrabold text-navy sm:text-2xl">{screen.title}</h3>
            <p className="mt-1.5 mb-4 text-sm text-slate-text">{screen.why}</p>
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
    case "postal":
      return <PostalScreen funnel={funnel} item={item} />
  }
}

/**
 * Question 1: three plain fields, the plate or the make and model. A full current plate moves on by
 * itself; otherwise "Continuer". A brand picked on the ad's landing page fills its field.
 */
function VehicleScreen({ funnel, item }: Props) {
  const { auto, errors, set, type } = useAuto(funnel, item)
  return (
    <div className="max-w-xl space-y-4">
      <TextField
        id="plate"
        label="Immatriculation"
        autoComplete="off"
        autoCapitalize="characters"
        placeholder="AB-123-CD"
        data-autofocus={auto.brand === "" || undefined}
        value={auto.plate}
        onChange={(event) => {
          const plate = maskPlate(event.target.value)
          type({ plate }, isCompleteSivPlate(plate))
        }}
        error={errors.plate}
        className="max-w-64"
      />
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
          data-autofocus={auto.brand !== "" || undefined}
          value={auto.model}
          onChange={(event) => set({ model: event.target.value.slice(0, 60) })}
          error={errors.model}
        />
      </div>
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
