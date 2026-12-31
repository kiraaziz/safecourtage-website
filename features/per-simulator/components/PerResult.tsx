"use client"

import { CheckCircle2, Loader2, Lock, Pencil, PiggyBank, Receipt, Sparkles, Wallet } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { CtaButton, TextField } from "@/features/quote-funnel/components/primitives"
import { formatEuro, formatRate, PER_SETTINGS, type PerAnswers, type PerSimulation } from "@/lib/per/simulation"
import type { PerSimulatorApi } from "../use-per-simulator"
import { PerChart } from "./PerChart"

/** The simulation, with the contact card beside it (under it on phones); after the lead, a thank-you in its place. */
export function PerResult({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, answers, simulation, dispatch } = simulator
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  if (!answers || !simulation) return null

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-12 sm:px-6 sm:pt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <p className="mb-2 w-fit rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">Simulation prête</p>
          <h2 ref={headingRef} tabIndex={-1} className="text-3xl leading-[1.05] font-extrabold outline-none sm:text-5xl">
            Votre simulation retraite
          </h2>
          <p className="mt-2 text-sm text-slate-text sm:text-base">
            {answers.age} ans, {paymentText(simulation)}, départ à {answers.retirementAge} ans
            {simulation.marginalRate > 0 ? `, tranche marginale de ${formatRate(simulation.marginalRate)}` : ""}.
          </p>
        </div>
        {state.phase === "result" && (
          <button
            type="button"
            onClick={() => dispatch({ type: "edit" })}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-violet transition-colors hover:bg-lavender focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none"
          >
            <Pencil className="size-4" aria-hidden />
            Modifier mes réponses
          </button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="space-y-6">
          <KeyFigures answers={answers} simulation={simulation} />
          <section className="rounded-[24px] border border-line bg-white p-4 sm:p-6" aria-labelledby="per-chart-title">
            <h3 id="per-chart-title" className="mb-3 text-lg font-extrabold text-navy">
              Évolution de votre épargne
            </h3>
            <PerChart series={simulation.series} />
          </section>
        </div>

        {/* On phones the contact card comes right after the chart, before the fine print. */}
        <aside className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {state.phase === "done" ? <ThankYou firstName={state.contact.firstName} /> : <ContactCard simulator={simulator} />}
        </aside>

        <div className="lg:col-start-1">
          <Explanations simulation={simulation} />
        </div>
      </div>
    </div>
  )
}

/** "10 000 € au départ et 200 € par mois", "10 000 € en une fois" or "200 € par mois". */
function paymentText(simulation: PerSimulation): string {
  const monthly = simulation.yearlyPayment / 12
  if (simulation.initial > 0 && monthly > 0) return `${formatEuro(simulation.initial)} au départ et ${formatEuro(monthly)} par mois`
  if (simulation.initial > 0) return `${formatEuro(simulation.initial)} en une fois`
  return `${formatEuro(monthly)} par mois`
}

function KeyFigures({ answers, simulation }: { answers: PerAnswers; simulation: PerSimulation }) {
  const monthly = simulation.yearlyPayment / 12
  const initialExtra = simulation.firstYearTaxSaving - simulation.yearlyTaxSaving
  const taxTile =
    monthly > 0
      ? {
          label: "Économie d'impôt par an",
          value: formatEuro(simulation.yearlyTaxSaving),
          note:
            simulation.yearlyTaxSaving === 0
              ? "aucune avec vos revenus actuels"
              : initialExtra > 0
                ? `+ ${formatEuro(initialExtra)} la 1re année avec le versement initial`
                : `soit ${formatEuro(simulation.totalTaxSaving)} en ${simulation.years} ans`,
        }
      : {
          label: "Économie d'impôt la 1re année",
          value: formatEuro(simulation.firstYearTaxSaving),
          note: simulation.firstYearTaxSaving > 0 ? "grâce à la déduction du versement" : "aucune avec vos revenus actuels",
        }
  const costTile =
    monthly > 0
      ? { label: "Effort réel par mois", value: formatEuro(simulation.monthlyEffort), note: `au lieu de ${formatEuro(monthly)} versés` }
      : { label: "Total versé", value: formatEuro(simulation.totalPaid), note: "en une seule fois" }
  const tiles = [
    {
      icon: PiggyBank,
      label: `Capital estimé à ${answers.retirementAge} ans`,
      value: formatEuro(simulation.capital),
      note: `dont ${formatEuro(simulation.gains)} de gains potentiels`,
      hero: true,
    },
    { icon: Receipt, ...taxTile, hero: false },
    { icon: Wallet, ...costTile, hero: false },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {tiles.map(({ icon: Icon, label, value, note, hero }) => (
        <div
          key={label}
          className={hero ? "rounded-[24px] bg-violet p-5 text-white" : "rounded-[24px] border border-line bg-white p-5"}
        >
          <Icon className={hero ? "size-5 text-white/80" : "size-5 text-violet"} aria-hidden />
          <p className={hero ? "mt-3 text-sm font-semibold text-white/85" : "mt-3 text-sm font-semibold text-slate-text"}>{label}</p>
          <p className={hero ? "mt-1 text-3xl font-extrabold tabular-nums" : "mt-1 text-3xl font-extrabold text-navy tabular-nums"}>
            {value}
          </p>
          <p className={hero ? "mt-1 text-xs text-white/80" : "mt-1 text-xs text-slate-text"}>{note}</p>
        </div>
      ))}
    </div>
  )
}

function Explanations({ simulation }: { simulation: PerSimulation }) {
  const capped = simulation.initial + simulation.yearlyPayment > simulation.ceiling
  const initialExtra = simulation.firstYearTaxSaving - simulation.yearlyTaxSaving
  return (
    <section className="space-y-3 text-sm leading-relaxed text-slate-text">
      <p>
        En versant {paymentText(simulation)} pendant {simulation.years} ans, vous épargnez{" "}
        <strong className="text-navy">{formatEuro(simulation.totalPaid)}</strong>. Placés à{" "}
        {formatRate(PER_SETTINGS.annualReturn)} par an net de frais, ils pourraient atteindre{" "}
        <strong className="text-navy">{formatEuro(simulation.capital)}</strong>.
      </p>
      {simulation.firstYearTaxSaving > 0 ? (
        <p>
          Vos versements sont déductibles de votre revenu imposable
          {capped ? ` jusqu'à ${formatEuro(simulation.ceiling)} par an, votre plafond estimé` : ""} :{" "}
          {simulation.yearlyTaxSaving > 0 && (
            <>
              chaque année, votre impôt baisse d'environ{" "}
              <strong className="text-navy">{formatEuro(simulation.yearlyTaxSaving)}</strong>
              {initialExtra > 0 ? ", et " : "."}
            </>
          )}
          {initialExtra > 0 && (
            <>
              {simulation.yearlyTaxSaving > 0 ? "de " : "la première année, votre impôt baisse d'environ "}
              <strong className="text-navy">{formatEuro(initialExtra)}</strong>
              {simulation.yearlyTaxSaving > 0 ? " de plus la première année grâce au versement initial." : "."}
            </>
          )}
        </p>
      ) : (
        <p>
          Avec vos revenus actuels, vous ne payez pas ou peu d'impôt : la déduction ne vous ferait rien économiser. Vous
          pouvez alors choisir de ne pas déduire vos versements, pour récupérer votre épargne sans impôt sur les sommes
          versées à la retraite. Votre conseiller vous aide à choisir.
        </p>
      )}

      <div className="rounded-2xl border border-violet/15 bg-lavender px-4 py-3 text-xs sm:text-sm">
        <p className="font-semibold text-navy">À savoir avant d'ouvrir un PER</p>
        <ul className="mt-1 list-disc space-y-1 pl-4">
          <li>
            Simulation indicative : le rendement de {formatRate(PER_SETTINGS.annualReturn)} par an net de frais est une
            hypothèse, le capital n'est pas garanti et peut baisser selon les supports choisis.
          </li>
          <li>
            L'épargne est bloquée jusqu'à la retraite, sauf cas légaux : achat de la résidence principale, invalidité,
            décès du conjoint, surendettement, fin de droits au chômage, liquidation judiciaire.
          </li>
          <li>
            À la sortie, les versements déduits sont imposés au barème et les gains soumis au prélèvement forfaitaire. Le
            calcul suppose une tranche d'imposition constante et n'utilise pas vos plafonds non consommés des années passées.
          </li>
        </ul>
      </div>
    </section>
  )
}

function ContactCard({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch, submitContact } = simulator
  const { contact, errors, submission } = state
  const isBusy = submission.status === "submitting"
  const set = (patch: Partial<typeof contact>) => dispatch({ type: "setContact", patch })

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isBusy) void submitContact()
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={isBusy} className="rounded-[24px] border-2 border-violet/25 bg-white p-5 shadow-[0_24px_48px_-32px_rgb(107_47_179/0.6)] sm:p-6">
      <h3 className="text-xl font-extrabold text-navy sm:text-2xl">Obtenez votre étude retraite personnalisée</h3>
      <p className="mt-1 mb-5 text-sm text-slate-text">
        Un conseiller affine ce calcul avec vous : plafonds réels, supports, sortie en capital ou en rente.
      </p>
      <div className="space-y-4">
        <TextField
          id="firstName"
          label="Votre prénom"
          autoComplete="given-name"
          value={contact.firstName}
          onChange={(event) => set({ firstName: event.target.value })}
          error={errors.firstName}
        />
        <TextField
          id="phone"
          label="Votre numéro de téléphone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="06 12 34 56 78"
          value={contact.phone}
          onChange={(event) => set({ phone: event.target.value })}
          error={errors.phone}
        />
      </div>

      {/* Honeypot — hidden from humans and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Site web
          <input tabIndex={-1} autoComplete="off" value={contact.website} onChange={(event) => set({ website: event.target.value })} />
        </label>
      </div>

      {submission.status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {submission.message}
        </p>
      )}

      <CtaButton type="submit" disabled={isBusy} className="mt-5 w-full whitespace-nowrap px-4 text-base">
        {isBusy ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Envoi en cours…
          </>
        ) : (
          <>
            <Sparkles className="size-4" aria-hidden />
            Obtenir mon étude gratuite
          </>
        )}
      </CtaButton>
      <p className="mt-3 text-center text-xs font-semibold text-success">Gratuit et sans engagement</p>
      <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-slate-text">
        <Lock className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
        En envoyant ce formulaire, vous acceptez d'être rappelé par Safe Courtage au sujet de votre retraite. Données
        chiffrées, jamais revendues.
      </p>
    </form>
  )
}

function ThankYou({ firstName }: { firstName: string }) {
  return (
    <section aria-live="polite" className="rounded-[24px] border-2 border-success/25 bg-white p-6">
      <CheckCircle2 className="size-8 text-success" aria-hidden />
      <h3 className="mt-3 text-xl font-extrabold text-navy sm:text-2xl">Merci {firstName.trim()} !</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-text">
        Votre simulation est bien transmise. Un conseiller Safe Courtage vous rappelle rapidement, du lundi au vendredi
        de 9h à 18h, pour préparer votre étude retraite personnalisée.
      </p>
      <a
        href="tel:0189711876"
        className="mt-4 inline-flex h-11 items-center rounded-full bg-lavender px-5 text-sm font-bold text-violet hover:bg-lavender-strong"
      >
        Ou appelez-nous : 01 89 71 18 76
      </a>
    </section>
  )
}
