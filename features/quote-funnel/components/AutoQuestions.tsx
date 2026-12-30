"use client"

import { cn } from "cn"
import { Check, ChevronDown, Pencil } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import {
  AUTO_BRANDS,
  type AutoForm,
  DRIVER_COUNTS,
  MILEAGES,
  maskCrm,
  maskDate,
  maskPlate,
  PARKINGS,
  POPULAR_MODELS,
  TOP_BRANDS,
} from "@/lib/quote/auto"
import { AUTO_SCREENS, type AutoField, type AutoScreen, autoAnswerText, autoScreenTitle, autoTypingDone } from "../auto-screens"
import { AUTO_SECTION_ITEMS, type AutoItemId, type AutoQuestionId } from "../questions"
import { activeAutoItem, type QuoteFunnelApi } from "../use-quote-funnel"
import { ChoiceCard, FieldError, TextField } from "./primitives"

type Props = { funnel: QuoteFunnelApi; item: AutoItemId }
type Option = { readonly value: string; readonly label: string; readonly description?: string }

const digitsOnly = (value: string, max: number) => value.replace(/\D/g, "").slice(0, max)

const FORMATS = {
  year: (value: string) => digitsOnly(value, 4),
  date: (value: string) => maskDate(value, true),
  month: (value: string) => maskDate(value, false),
  power: (value: string) => digitsOnly(value, 2),
  crm: maskCrm,
} as const

const asOptions = (values: readonly string[]): Option[] => values.map((value) => ({ value, label: value }))

function useAuto(funnel: QuoteFunnelApi, item: AutoItemId) {
  const { state, dispatch, pickAuto, confirmAuto } = funnel
  return {
    auto: state.auto,
    errors: state.errors,
    set: (patch: Partial<AutoForm>) => dispatch({ type: "setAuto", patch }),
    /** A tapped answer: saved, then the next question follows. */
    pick: (patch: Partial<AutoForm>) => pickAuto(item, { type: "setAuto", patch }),
    /** A typed answer: saved as soon as its format is complete (`done`), else only stored. */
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
            <h3 className="text-xl leading-tight font-extrabold text-navy sm:text-2xl">{autoScreenTitle(screen, state.auto)}</h3>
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

/** Renders the car question `item`, most of them answered in one tap. */
function AutoQuestion({ item, funnel }: Props) {
  const screen = AUTO_SCREENS[item]
  switch (screen.kind) {
    case "brand":
      return <BrandScreen funnel={funnel} item={item} />
    case "model":
      return <ModelScreen funnel={funnel} item={item} />
    case "choice":
      return <ChoiceScreen funnel={funnel} item={item} screen={screen} />
    case "text":
      return <TextScreen funnel={funnel} item={item} screen={screen} />
    case "pickOrType":
      return <PickOrTypeScreen funnel={funnel} item={item} screen={screen} />
    case "postal":
      return <PostalScreen funnel={funnel} item={item} />
    case "extras":
      return <ExtrasScreen funnel={funnel} item={item} />
  }
}

/** Tap cards for the usual answers plus a free-text field for anything else. */
function PickOrType({
  name,
  legend,
  options,
  value,
  onPick,
  onType,
  mask = (typed) => typed.slice(0, 60),
  inputMode,
  inputLabel,
  placeholder,
  hint,
  error,
  listId,
  suggestions,
}: {
  name: AutoField
  legend: string
  options: readonly Option[]
  value: string
  onPick: (value: string) => void
  onType: (value: string) => void
  mask?: (value: string) => string
  inputMode?: "numeric" | "decimal" | "text"
  inputLabel: string
  placeholder: string
  hint?: string
  error: string | undefined
  listId?: string
  suggestions?: readonly string[]
}) {
  const typed = options.some((option) => option.value === value) ? "" : value
  return (
    <div className="space-y-5">
      {options.length > 0 && (
        <fieldset>
          <legend className="sr-only">{legend}</legend>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {options.map((option) => (
              <ChoiceCard
                key={option.value}
                size="sm"
                name={name}
                value={option.value}
                checked={value === option.value}
                onSelect={onType}
                onPick={onPick}
                label={option.label}
                description={option.description}
                describeOnMobile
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
          inputMode={inputMode}
          autoComplete="off"
          placeholder={placeholder}
          data-autofocus={options.length === 0 || undefined}
          value={typed}
          onChange={(event) => onType(mask(event.target.value))}
          error={error}
        />
        {hint && <p className="mt-2 text-sm text-slate-text">{hint}</p>}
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

function BrandScreen({ funnel, item }: Props) {
  const { auto, errors, set, pick } = useAuto(funnel, item)
  const brands: readonly string[] = TOP_BRANDS
  return (
    <PickOrType
      name="brand"
      legend="Marque du véhicule"
      options={asOptions(brands)}
      value={auto.brand}
      // A new brand makes the model chosen for the previous one meaningless.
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

function ModelScreen({ funnel, item }: Props) {
  const { auto, errors, set, pick } = useAuto(funnel, item)
  const models = POPULAR_MODELS[auto.brand as keyof typeof POPULAR_MODELS] ?? []
  return (
    <PickOrType
      name="model"
      legend={`Modèle ${auto.brand}`}
      options={asOptions(models)}
      value={auto.model}
      onPick={(model) => pick({ model })}
      onType={(model) => set({ model })}
      inputLabel={models.length > 0 ? "Autre modèle" : "Modèle"}
      placeholder="Saisissez le modèle"
      error={errors.model}
    />
  )
}

function PickOrTypeScreen({ funnel, item, screen }: Props & { screen: Extract<AutoScreen, { kind: "pickOrType" }> }) {
  const { auto, errors, pick, type } = useAuto(funnel, item)
  const { field } = screen
  return (
    <PickOrType
      name={field}
      legend={screen.inputLabel}
      options={screen.options}
      value={auto[field]}
      onPick={(value) => pick({ [field]: value })}
      onType={(value) => type({ [field]: value }, autoTypingDone(screen.format, value))}
      mask={FORMATS[screen.format]}
      inputMode="numeric"
      inputLabel={screen.inputLabel}
      placeholder={screen.placeholder}
      hint={screen.hint}
      error={errors[field]}
    />
  )
}

function ChoiceScreen({ funnel, item, screen }: Props & { screen: Extract<AutoScreen, { kind: "choice" }> }) {
  const { auto, errors, set, pick } = useAuto(funnel, item)
  const { field, options } = screen
  return (
    <fieldset aria-describedby={errors[field] ? `${field}-error` : undefined}>
      <legend className="sr-only">{typeof screen.title === "string" ? screen.title : field}</legend>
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

function TextScreen({ funnel, item, screen }: Props & { screen: Extract<AutoScreen, { kind: "text" }> }) {
  const { auto, errors, type } = useAuto(funnel, item)
  return (
    <TextField
      id={screen.field}
      label={screen.label}
      inputMode="numeric"
      autoComplete={screen.format === "date" ? "bday" : "off"}
      placeholder={screen.placeholder}
      data-autofocus
      value={auto[screen.field]}
      onChange={(event) => {
        const value = FORMATS[screen.format](event.target.value)
        type({ [screen.field]: value }, autoTypingDone(screen.format, value))
      }}
      error={errors[screen.field]}
      className="max-w-sm"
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

/** Optional single choice as small pills; picking the selected one again clears it. */
function Pills({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: AutoField
  legend: string
  options: readonly Option[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-navy">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const checked = value === option.value
          return (
            <label
              key={option.value}
              className={cn(
                "cursor-pointer rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30",
                checked ? "border-violet bg-lavender text-violet" : "border-line bg-white text-navy hover:border-[#c9b0ee]",
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(checked ? "" : option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

const EXTRA_FIELDS = ["plate", "mileage", "parking", "driverCount", "startDate"] as const

function ExtrasScreen({ funnel, item }: Props) {
  const { auto, errors, set } = useAuto(funnel, item)
  const filledOrInvalid = EXTRA_FIELDS.some((field) => auto[field] !== "" || errors[field])
  const [open, setOpen] = useState(filledOrInvalid)
  const expanded = open || filledOrInvalid

  return (
    <div className="max-w-xl">
      <p className="text-slate-text">Cliquez sur « Continuer » pour voir vos 3 formules.</p>
      <div className="mt-5 rounded-2xl border border-line bg-white">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="auto-extras"
          onClick={() => setOpen(!expanded)}
          className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left font-semibold text-navy focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none"
        >
          <span>
            Informations complémentaires <span className="font-normal text-slate-text">(facultatif)</span>
          </span>
          <ChevronDown className={cn("size-5 shrink-0 text-violet transition-transform", expanded && "rotate-180")} aria-hidden />
        </button>
        {expanded && (
          <div id="auto-extras" className="space-y-5 border-t border-line px-4 pt-4 pb-5">
            <TextField
              id="plate"
              label="Immatriculation"
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="AB-123-CD"
              value={auto.plate}
              onChange={(event) => set({ plate: maskPlate(event.target.value) })}
              error={errors.plate}
              className="max-w-64"
            />
            <Pills name="mileage" legend="Kilométrage annuel" options={MILEAGES} value={auto.mileage} onChange={(mileage) => set({ mileage })} />
            <Pills name="parking" legend="Stationnement la nuit" options={PARKINGS} value={auto.parking} onChange={(parking) => set({ parking })} />
            <Pills
              name="driverCount"
              legend="Nombre de conducteurs"
              options={DRIVER_COUNTS}
              value={auto.driverCount}
              onChange={(driverCount) => set({ driverCount })}
            />
            <TextField
              id="startDate"
              label="Date d'effet souhaitée"
              inputMode="numeric"
              placeholder="JJ/MM/AAAA"
              value={auto.startDate}
              onChange={(event) => set({ startDate: maskDate(event.target.value, true) })}
              error={errors.startDate}
              className="max-w-64"
            />
          </div>
        )}
      </div>
    </div>
  )
}
