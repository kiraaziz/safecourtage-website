"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Briefcase, Info, Landmark, Store, User } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { ChoiceCard, CtaButton, FieldError, TextField } from "@/features/quote-funnel/components/primitives"
import {
  CHILDREN_VALUES,
  FAMILY_LABELS,
  FAMILY_SITUATIONS,
  hasInitial,
  hasMonthly,
  PER_STATUS_LABELS,
  PER_STATUSES,
  type PerStatus,
  projectSavings,
  RETIREMENT_AGE_DEFAULT,
  SAVING_MODE_LABELS,
  SAVING_MODES,
  type SavingMode,
} from "@/lib/per/simulation"
import { AmountField } from "./components/AmountField"
import { Chips } from "./components/Chips"
import { PerContact } from "./components/PerContact"
import { PerResult } from "./components/PerResult"
import { SavingPreview } from "./components/SavingPreview"
import { PER_STEPS, type PerEntry, type PerSimulatorApi, usePerSimulator } from "./use-per-simulator"

const STATUS_ICONS = { salarie: Briefcase, independant: Store, fonctionnaire: Landmark, autre: User } as const
const STATUS_HINTS: Record<PerStatus, string> = {
  salarie: "Du privé, en CDI ou CDD",
  independant: "TNS, gérant, profession libérale",
  fonctionnaire: "Fonction publique",
  autre: "Sans activité, retraité…",
}

/** Each screen: its title, and why it is asked (shown at the bottom). */
const SCREENS = [
  { title: "Quelle est votre situation professionnelle ?", why: "Votre statut fixe votre plafond de déduction : les indépendants peuvent déduire davantage." },
  { title: "Quel âge avez-vous ?", why: "Le nombre d'années jusqu'à la retraite détermine le capital que vos versements peuvent constituer." },
  {
    title: "Quel est votre revenu net imposable annuel ?",
    why: "Il figure sur votre avis d'impôt. Il donne votre tranche d'imposition, donc ce que chaque euro versé vous fait économiser.",
  },
  { title: "Quelle est votre situation familiale ?", why: "Le nombre de parts de votre foyer fiscal change votre tranche d'imposition." },
  {
    title: "Comment souhaitez-vous épargner pour votre retraite ?",
    why: "Vous restez libre d'ajouter des versements, de les ajuster ou de les suspendre à tout moment.",
  },
] as const

export function PerSimulator({ entry }: { entry: PerEntry }) {
  const simulator = usePerSimulator(entry)
  if (simulator.state.phase === "contact") return <PerContact simulator={simulator} />
  if (simulator.state.phase === "done") return <PerResult simulator={simulator} />
  return <PerQuestions simulator={simulator} />
}

function PerQuestions({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, next, back } = simulator
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const lastIndex = useRef(state.index)
  const screen = SCREENS[state.index] ?? SCREENS[0]
  const step = PER_STEPS[state.index] ?? PER_STEPS[0]
  const progress = ((state.index + 1) / (PER_STEPS.length + 1)) * 100
  // The status screen moves on by a tap; "Continuer" shows once an answer is there.
  const showContinue = state.index !== 0 || state.form.status !== ""

  // New screen: back to the top, focus on its title for screen readers (not on arrival).
  useEffect(() => {
    if (lastIndex.current === state.index) return
    lastIndex.current = state.index
    window.scrollTo({ top: 0 })
    const field = formRef.current?.querySelector<HTMLElement>("[data-autofocus]")
    ;(field ?? headingRef.current)?.focus({ preventScroll: true })
  })

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    next()
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="sticky top-14 z-30 border-b border-border bg-white/95 backdrop-blur sm:top-16">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-2.5 sm:px-6">
          <p className="shrink-0 text-xs text-slate-text sm:text-sm">
            <span className="font-semibold text-navy">
              Étape {state.index + 1}/{PER_STEPS.length}
            </span>{" "}
            · {step.label}
          </p>
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-lavender-strong"
            role="progressbar"
            aria-label="Progression de la simulation"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <motion.div
              className="h-full rounded-full bg-violet"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mx-auto w-full max-w-2xl flex-1 px-4 pt-5 pb-10 sm:px-6 sm:pt-10">
        {state.index > 0 ? (
          <button
            type="button"
            onClick={back}
            className="-ml-2 mb-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none sm:mb-5"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </button>
        ) : (
          <p className="mb-3 w-fit rounded-full bg-lavender px-3 py-1 text-xs font-bold text-violet sm:mb-5">
            Simulateur PER · Résultat immédiat et gratuit
          </p>
        )}

        <h2 ref={headingRef} tabIndex={-1} className="mb-6 text-3xl leading-[1.05] font-extrabold outline-none sm:mb-8 sm:text-5xl">
          {screen.title}
        </h2>

        <motion.div key={state.index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {state.index === 0 && <StatusScreen simulator={simulator} />}
          {state.index === 1 && <AgeScreen simulator={simulator} />}
          {state.index === 2 && <IncomeScreen simulator={simulator} />}
          {state.index === 3 && <HouseholdScreen simulator={simulator} />}
          {state.index === 4 && <SavingScreen simulator={simulator} />}
        </motion.div>

        {showContinue && (
          <CtaButton type="submit" className="mt-8 w-full sm:w-auto">
            {state.index === PER_STEPS.length - 1 ? "Voir ma simulation" : "Continuer"}
            <ArrowRight className="size-5" aria-hidden />
          </CtaButton>
        )}

        <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-slate-text sm:text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden />
          <span>
            <span className="font-semibold text-navy">Pourquoi cette question ? </span>
            {screen.why}
          </span>
        </p>
      </form>
    </div>
  )
}

function StatusScreen({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch, next } = simulator
  return (
    <fieldset>
      <legend className="sr-only">Situation professionnelle</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {PER_STATUSES.map((status) => (
          <ChoiceCard
            key={status}
            name="status"
            value={status}
            checked={state.form.status === status}
            onSelect={(value) => dispatch({ type: "set", patch: { status: value } })}
            onPick={(value) => next({ status: value })}
            label={PER_STATUS_LABELS[status]}
            description={STATUS_HINTS[status]}
            icon={STATUS_ICONS[status]}
          />
        ))}
      </div>
      <FieldError id="status-error" message={state.errors.status} />
    </fieldset>
  )
}

function AgeScreen({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch } = simulator
  const digits = (value: string) => value.replace(/\D/g, "").slice(0, 2)
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
      <TextField
        id="age"
        label="Votre âge"
        inputMode="numeric"
        autoComplete="off"
        placeholder="Ex. 40"
        data-autofocus
        value={state.form.age}
        onChange={(event) => dispatch({ type: "set", patch: { age: digits(event.target.value) } })}
        error={state.errors.age}
      />
      <div>
        <TextField
          id="retirementAge"
          label="Âge de départ à la retraite"
          inputMode="numeric"
          autoComplete="off"
          value={state.form.retirementAge}
          onChange={(event) => dispatch({ type: "set", patch: { retirementAge: digits(event.target.value) } })}
          error={state.errors.retirementAge}
        />
        {!state.errors.retirementAge && (
          <p className="mt-1 text-xs text-slate-text">{RETIREMENT_AGE_DEFAULT} ans par défaut, modifiable</p>
        )}
      </div>
    </div>
  )
}

function IncomeScreen({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch } = simulator
  return (
    <AmountField
      id="income"
      label="Votre revenu net imposable annuel"
      unit="€ / an"
      maxDigits={7}
      placeholder="Ex. 35 000"
      autoFocusOnEnter
      value={state.form.income}
      onChange={(income) => dispatch({ type: "set", patch: { income } })}
      hint="Le vôtre uniquement : celui de votre conjoint est demandé ensuite."
      error={state.errors.income}
    />
  )
}

function HouseholdScreen({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch } = simulator
  const set = (patch: Partial<typeof state.form>) => dispatch({ type: "set", patch })
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-1 block text-xs font-semibold text-navy sm:text-sm">Situation</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {FAMILY_SITUATIONS.map((family) => (
            <ChoiceCard
              key={family}
              name="family"
              value={family}
              size="sm"
              checked={state.form.family === family}
              onSelect={(value) => set({ family: value, spouseIncome: value === "couple" ? state.form.spouseIncome : "" })}
              label={FAMILY_LABELS[family]}
            />
          ))}
        </div>
        <FieldError id="family-error" message={state.errors.family} />
      </fieldset>

      {state.form.family === "couple" && (
        <AmountField
          id="spouseIncome"
          label="Revenu net imposable de votre conjoint"
          unit="€ / an"
          maxDigits={7}
          placeholder="Ex. 30 000"
          value={state.form.spouseIncome}
          onChange={(spouseIncome) => set({ spouseIncome })}
          hint="Imposition commune. Saisissez 0 s'il n'a pas de revenu."
          error={state.errors.spouseIncome}
        />
      )}

      <Chips
        name="children"
        label="Enfants à charge"
        value={state.form.children}
        onChange={(value) => set({ children: value })}
        options={CHILDREN_VALUES.map((value) => ({ value, label: value === "4" ? "4 et +" : value }))}
        error={state.errors.children}
      />
    </div>
  )
}


function isSavingMode(value: string): value is SavingMode {
  return (SAVING_MODES as readonly string[]).includes(value)
}

/** Whole number of a digits-only field, or null when empty. */
function amountOf(digits: string): number | null {
  return digits === "" ? null : Number(digits)
}

function SavingScreen({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch } = simulator
  const { form, errors } = state
  const set = (patch: Partial<typeof form>) => dispatch({ type: "set", patch })
  const mode = isSavingMode(form.mode) ? form.mode : null

  // Live estimate, once each amount the mode asks for is there.
  const initial = mode && hasInitial(mode) ? amountOf(form.initial) : 0
  const monthly = mode && hasMonthly(mode) ? amountOf(form.monthly) : 0
  const age = Number(form.age)
  const retirementAge = Number(form.retirementAge)
  const preview =
    mode && initial !== null && monthly !== null && initial + monthly > 0
      ? projectSavings({ age, retirementAge, initial, monthly })
      : null

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="sr-only">Mode d'épargne</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SAVING_MODES.map((value) => (
            <ChoiceCard
              key={value}
              name="mode"
              value={value}
              size="sm"
              checked={form.mode === value}
              onSelect={(picked) => set({ mode: picked })}
              label={SAVING_MODE_LABELS[value]}
            />
          ))}
        </div>
        <FieldError id="mode-error" message={errors.mode} />
      </fieldset>

      {mode && (
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          {hasInitial(mode) && (
            <AmountField
              id="initial"
              label="Montant du versement initial"
              unit="€"
              maxDigits={7}
              placeholder="Ex. 20 000"
              // The field appears on the visitor's own tap on a mode.
              autoFocus
              value={form.initial}
              onChange={(initial) => set({ initial })}
              error={errors.initial}
            />
          )}
          {hasMonthly(mode) && (
            <AmountField
              id="monthly"
              label="Versement mensuel"
              unit="€ / mois"
              maxDigits={4}
              placeholder="Ex. 150"
              autoFocus={!hasInitial(mode)}
              value={form.monthly}
              onChange={(monthly) => set({ monthly })}
              error={errors.monthly}
            />
          )}
        </div>
      )}

      {preview && <SavingPreview projection={preview} age={age} retirementAge={retirementAge} />}
    </div>
  )
}
