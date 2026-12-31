"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Home, Repeat, User, Users } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { AmountField } from "@/features/per-simulator/components/AmountField"
import { ChoiceCard, CtaButton, FieldError } from "@/features/quote-funnel/components/primitives"
import { BORROWER_COUNTS, BORROWER_LABELS, LOAN_SITUATION_LABELS, LOAN_SITUATIONS } from "@/lib/emprunteur/estimate"
import { LoanContact } from "./LoanContact"
import { LoanResult } from "./LoanResult"
import { LOAN_STEPS, type LoanEntry, type LoanEstimatorApi, useLoanEstimator } from "./use-loan-estimator"

const SITUATION_ICONS = { nouveau: Home, "en-cours": Repeat } as const
const SITUATION_HINTS = { nouveau: "Achat, construction, rachat de crédit", "en-cours": "Changer d'assurance (loi Lemoine)" } as const
const BORROWER_ICONS = { seul: User, deux: Users } as const

/** Screen titles; the loan screens ask for what is left when the loan is in progress. */
function screenTitle(index: number, inProgress: boolean): string {
  switch (index) {
    case 0:
      return "Quelle est votre situation ?"
    case 1:
      return "Vous empruntez ?"
    case 2:
      return "Quel est votre âge ?"
    case 3:
      return inProgress ? "Quel est le capital restant dû ?" : "Quel est le montant de votre prêt ?"
    default:
      return inProgress ? "Quelle est la durée restante de votre prêt ?" : "Quelle est la durée de votre prêt ?"
  }
}

export function LoanEstimator({ entry }: { entry: LoanEntry }) {
  const estimator = useLoanEstimator(entry)
  if (estimator.state.phase === "contact") return <LoanContact estimator={estimator} />
  if (estimator.state.phase === "done") return <LoanResult estimator={estimator} />
  return <LoanQuestions estimator={estimator} />
}

function LoanQuestions({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, next, back } = estimator
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const lastIndex = useRef(state.index)
  const step = LOAN_STEPS[state.index] ?? LOAN_STEPS[0]
  const progress = ((state.index + 1) / LOAN_STEPS.length) * 100
  const inProgress = state.form.situation === "en-cours"
  // The two card screens move on by a tap; "Continuer" shows once an answer is there.
  const showContinue =
    state.index === 0 ? state.form.situation !== "" : state.index === 1 ? state.form.borrowers !== "" : true

  // New screen: back to the top, focus on its field (or its title for screen readers). Not on arrival.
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
              Étape {state.index + 1}/{LOAN_STEPS.length}
            </span>{" "}
            · {step.label}
          </p>
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-lavender-strong"
            role="progressbar"
            aria-label="Progression de l'estimation"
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
            Assurance emprunteur · Estimation en 30 secondes
          </p>
        )}

        <h2 ref={headingRef} tabIndex={-1} className="mb-6 text-3xl leading-[1.05] font-extrabold outline-none sm:mb-8 sm:text-5xl">
          {screenTitle(state.index, inProgress)}
        </h2>

        <motion.div key={state.index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {state.index === 0 && <SituationScreen estimator={estimator} />}
          {state.index === 1 && <BorrowersScreen estimator={estimator} />}
          {state.index === 2 && <AgeScreen estimator={estimator} />}
          {state.index === 3 && <AmountScreen estimator={estimator} inProgress={inProgress} />}
          {state.index === 4 && <YearsScreen estimator={estimator} inProgress={inProgress} />}
        </motion.div>

        {showContinue && (
          <CtaButton type="submit" className="mt-8 w-full sm:w-auto">
            {state.index === LOAN_STEPS.length - 1 ? "Voir mon estimation" : "Continuer"}
            <ArrowRight className="size-5" aria-hidden />
          </CtaButton>
        )}
      </form>
    </div>
  )
}

function SituationScreen({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, dispatch, next } = estimator
  return (
    <fieldset>
      <legend className="sr-only">Votre situation</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {LOAN_SITUATIONS.map((situation) => (
          <ChoiceCard
            key={situation}
            name="situation"
            value={situation}
            checked={state.form.situation === situation}
            onSelect={(value) => dispatch({ type: "set", patch: { situation: value } })}
            onPick={(value) => next({ situation: value })}
            label={LOAN_SITUATION_LABELS[situation]}
            description={SITUATION_HINTS[situation]}
            icon={SITUATION_ICONS[situation]}
            describeOnMobile
          />
        ))}
      </div>
      <FieldError id="situation-error" message={state.errors.situation} />
    </fieldset>
  )
}

function BorrowersScreen({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, dispatch, next } = estimator
  return (
    <fieldset>
      <legend className="sr-only">Nombre d'emprunteurs</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {BORROWER_COUNTS.map((count) => (
          <ChoiceCard
            key={count}
            name="borrowers"
            value={count}
            checked={state.form.borrowers === count}
            onSelect={(value) => dispatch({ type: "set", patch: { borrowers: value, coAge: value === "deux" ? state.form.coAge : "" } })}
            onPick={(value) => next({ borrowers: value, coAge: value === "deux" ? state.form.coAge : "" })}
            label={BORROWER_LABELS[count]}
            icon={BORROWER_ICONS[count]}
          />
        ))}
      </div>
      <FieldError id="borrowers-error" message={state.errors.borrowers} />
    </fieldset>
  )
}

function AgeScreen({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, dispatch } = estimator
  const together = state.form.borrowers === "deux"
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
      <AmountField
        id="age"
        label={together ? "Votre âge" : "Âge"}
        unit="ans"
        maxDigits={2}
        placeholder="Ex. 35"
        autoFocusOnEnter
        value={state.form.age}
        onChange={(age) => dispatch({ type: "set", patch: { age } })}
        error={state.errors.age}
      />
      {together && (
        <AmountField
          id="coAge"
          label="Âge du co-emprunteur"
          unit="ans"
          maxDigits={2}
          placeholder="Ex. 33"
          value={state.form.coAge}
          onChange={(coAge) => dispatch({ type: "set", patch: { coAge } })}
          error={state.errors.coAge}
        />
      )}
    </div>
  )
}

function AmountScreen({ estimator, inProgress }: { estimator: LoanEstimatorApi; inProgress: boolean }) {
  const { state, dispatch } = estimator
  return (
    <AmountField
      id="amount"
      label={inProgress ? "Capital restant dû" : "Montant"}
      unit="€"
      maxDigits={7}
      placeholder="Ex. 200 000"
      autoFocusOnEnter
      value={state.form.amount}
      onChange={(amount) => dispatch({ type: "set", patch: { amount } })}
      hint={inProgress ? "Il figure sur votre tableau d'amortissement." : undefined}
      error={state.errors.amount}
    />
  )
}

function YearsScreen({ estimator, inProgress }: { estimator: LoanEstimatorApi; inProgress: boolean }) {
  const { state, dispatch } = estimator
  return (
    <AmountField
      id="years"
      label={inProgress ? "Durée restante" : "Durée"}
      unit="années"
      maxDigits={2}
      placeholder="Ex. 20"
      autoFocusOnEnter
      value={state.form.years}
      onChange={(years) => dispatch({ type: "set", patch: { years } })}
      error={state.errors.years}
    />
  )
}
