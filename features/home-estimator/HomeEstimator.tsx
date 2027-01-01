"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Building2, Check, DoorClosed, House, KeyRound, Landmark, Loader2, MapPin, TreePalm, Users } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { AmountField } from "@/features/per-simulator/components/AmountField"
import { ChoiceCard, CtaButton, FieldError, FieldLabel, TextField } from "@/features/quote-funnel/components/primitives"
import {
  HOME_STATUS_LABELS,
  HOME_STATUSES,
  HOME_TYPE_LABELS,
  HOME_TYPES,
  HOME_USAGE_LABELS,
  usagesFor,
} from "@/lib/habitation/estimate"
import { HomeContact } from "./HomeContact"
import { HomeResult } from "./HomeResult"
import { useCommuneLookup } from "./use-commune-lookup"
import { HOME_STEPS, type HomeEntry, type HomeEstimatorApi, useHomeEstimator } from "./use-home-estimator"

const TYPE_ICONS = { appartement: Building2, maison: House } as const
const STATUS_ICONS = { locataire: KeyRound, proprietaire: House, pno: Landmark } as const
const STATUS_HINTS = {
  locataire: "Vous louez le logement où vous vivez",
  proprietaire: "Vous vivez dans le logement dont vous êtes propriétaire",
  pno: "Vous louez votre logement ou il est vide",
} as const
const USAGE_ICONS = { principale: House, secondaire: TreePalm, loue: Users, vacant: DoorClosed } as const

const SCREEN_TITLES = [
  "Quel type de logement souhaitez-vous assurer ?",
  "Quel est votre statut ?",
  "Quel est l'usage de votre logement ?",
  "Quelle est la surface de votre logement ?",
  "Où se situe votre logement ?",
] as const

export function HomeEstimator({ entry }: { entry: HomeEntry }) {
  const estimator = useHomeEstimator(entry)
  if (estimator.state.phase === "contact") return <HomeContact estimator={estimator} />
  if (estimator.state.phase === "done") return <HomeResult estimator={estimator} />
  return <HomeQuestions estimator={estimator} />
}

function HomeQuestions({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, next, back } = estimator
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const lastIndex = useRef(state.index)
  const step = HOME_STEPS[state.index] ?? HOME_STEPS[0]
  const progress = ((state.index + 1) / HOME_STEPS.length) * 100
  // The three card screens move on by a tap; "Continuer" shows once an answer is there.
  const cardAnswer = [state.form.homeType, state.form.status, state.form.usage][state.index]
  const showContinue = cardAnswer === undefined || cardAnswer !== ""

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
              Étape {state.index + 1}/{HOME_STEPS.length}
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
            Assurance habitation · Tarif en moins d'une minute
          </p>
        )}

        <h2 ref={headingRef} tabIndex={-1} className="mb-6 text-3xl leading-[1.05] font-extrabold outline-none sm:mb-8 sm:text-5xl">
          {SCREEN_TITLES[state.index]}
        </h2>

        <motion.div key={state.index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {state.index === 0 && <TypeScreen estimator={estimator} />}
          {state.index === 1 && <StatusScreen estimator={estimator} />}
          {state.index === 2 && <UsageScreen estimator={estimator} />}
          {state.index === 3 && <SurfaceScreen estimator={estimator} />}
          {state.index === 4 && <PlaceScreen estimator={estimator} />}
        </motion.div>

        {showContinue && (
          <CtaButton type="submit" className="mt-8 w-full sm:w-auto">
            {state.index === HOME_STEPS.length - 1 ? "Voir mon tarif" : "Continuer"}
            <ArrowRight className="size-5" aria-hidden />
          </CtaButton>
        )}

        {state.index === 0 && (
          <p className="mt-6 text-xs text-slate-text sm:text-sm">Gratuit · Sans engagement · Données sécurisées</p>
        )}
      </form>
    </div>
  )
}

function TypeScreen({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch, next } = estimator
  return (
    <fieldset>
      <legend className="sr-only">Type de logement</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {HOME_TYPES.map((homeType) => (
          <ChoiceCard
            key={homeType}
            name="homeType"
            value={homeType}
            checked={state.form.homeType === homeType}
            onSelect={(value) => dispatch({ type: "set", patch: { homeType: value } })}
            onPick={(value) => next({ homeType: value })}
            label={HOME_TYPE_LABELS[homeType]}
            icon={TYPE_ICONS[homeType]}
          />
        ))}
      </div>
      <FieldError id="homeType-error" message={state.errors.homeType} />
    </fieldset>
  )
}

function StatusScreen({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch, next } = estimator
  // A landlord's home is rented or vacant, an occupant's is a main or second home: drop a usage that no longer fits.
  const patchFor = (status: string) => ({
    status,
    usage: (usagesFor(status === "pno" ? "pno" : "") as readonly string[]).includes(state.form.usage) ? state.form.usage : "",
  })
  return (
    <fieldset>
      <legend className="sr-only">Votre statut</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {HOME_STATUSES.map((status) => (
          <ChoiceCard
            key={status}
            name="status"
            value={status}
            checked={state.form.status === status}
            onSelect={(value) => dispatch({ type: "set", patch: patchFor(value) })}
            onPick={(value) => next(patchFor(value))}
            label={HOME_STATUS_LABELS[status]}
            description={STATUS_HINTS[status]}
            icon={STATUS_ICONS[status]}
            describeOnMobile
          />
        ))}
      </div>
      <FieldError id="status-error" message={state.errors.status} />
    </fieldset>
  )
}

function UsageScreen({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch, next } = estimator
  const usages = usagesFor(state.form.status === "pno" ? "pno" : "")
  return (
    <fieldset>
      <legend className="sr-only">Usage du logement</legend>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {usages.map((usage) => (
          <ChoiceCard
            key={usage}
            name="usage"
            value={usage}
            checked={state.form.usage === usage}
            onSelect={(value) => dispatch({ type: "set", patch: { usage: value } })}
            onPick={(value) => next({ usage: value })}
            label={HOME_USAGE_LABELS[usage]}
            icon={USAGE_ICONS[usage]}
          />
        ))}
      </div>
      <FieldError id="usage-error" message={state.errors.usage} />
    </fieldset>
  )
}

function SurfaceScreen({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch } = estimator
  return (
    <AmountField
      id="surface"
      label="Surface habitable"
      unit="m²"
      maxDigits={4}
      placeholder="Ex. 45"
      autoFocusOnEnter
      value={state.form.surface}
      onChange={(surface) => dispatch({ type: "set", patch: { surface } })}
      hint="Une estimation suffit."
      error={state.errors.surface}
    />
  )
}

function PlaceScreen({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch } = estimator
  const lookup = useCommuneLookup(state.form.postalCode)
  const names = lookup.status === "found" ? lookup.names : []

  // Pick the town on its own when the postal code has only one; keep the visitor's pick otherwise.
  useEffect(() => {
    if (lookup.status !== "found") return
    if (!lookup.names.includes(state.form.city)) dispatch({ type: "set", patch: { city: lookup.names[0] ?? "" } })
  }, [lookup, state.form.city, dispatch])

  return (
    <div className="max-w-sm space-y-5">
      <TextField
        id="postalCode"
        label="Code postal"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="Ex. 75011"
        data-autofocus=""
        value={state.form.postalCode}
        onChange={(event) => dispatch({ type: "set", patch: { postalCode: event.target.value.replace(/\D/g, "").slice(0, 5), city: "" } })}
        error={state.errors.postalCode}
      />

      <div aria-live="polite" className="text-sm">
        {lookup.status === "loading" && (
          <p className="flex items-center gap-2 text-slate-text">
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Recherche de la commune…
          </p>
        )}
        {lookup.status === "found" && names.length === 1 && (
          <p className="flex items-center gap-2 font-semibold text-navy">
            <Check className="size-4 text-success" aria-hidden />
            {names[0]}
          </p>
        )}
        {lookup.status === "none" && <p className="text-slate-text">Aucune commune trouvée pour ce code postal.</p>}
      </div>

      {names.length > 1 && (
        <div>
          <FieldLabel htmlFor="city">Commune</FieldLabel>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-violet" aria-hidden />
            <select
              id="city"
              value={state.form.city}
              onChange={(event) => dispatch({ type: "set", patch: { city: event.target.value } })}
              className="h-13 w-full appearance-none rounded-2xl border-[1.5px] border-input bg-white pr-4 pl-10 text-base text-navy outline-none transition focus-visible:border-violet focus-visible:ring-3 focus-visible:ring-violet/20"
            >
              {names.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  )
}
