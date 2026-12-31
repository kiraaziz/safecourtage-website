"use client"

import { CheckCircle2, Info, Loader2, Lock, Pencil, Sparkles } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { CtaButton, TextField } from "@/features/quote-funnel/components/primitives"
import { formatEuro, formatMonthly, LOAN_HYPOTHESES, type LoanAnswers, type LoanEstimate } from "@/lib/emprunteur/estimate"
import type { LoanEstimatorApi } from "./use-loan-estimator"

/** The estimate, with the contact card beside it (under it on phones); after the lead, a thank-you in its place. */
export function LoanResult({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, answers, estimate, dispatch } = estimator
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  if (!answers || !estimate) return null

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-12 sm:px-6 sm:pt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <p className="mb-2 w-fit rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">Estimation prête</p>
          <h2 ref={headingRef} tabIndex={-1} className="text-3xl leading-[1.05] font-extrabold outline-none sm:text-5xl">
            Votre estimation est prête !
          </h2>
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
        <EstimateCard answers={answers} estimate={estimate} />
        <aside className="lg:sticky lg:top-24">
          {state.phase === "done" ? <ThankYou firstName={state.contact.firstName} /> : <ContactCard estimator={estimator} />}
        </aside>
      </div>
    </div>
  )
}

function EstimateCard({ answers, estimate }: { answers: LoanAnswers; estimate: LoanEstimate }) {
  const together = answers.borrowers === "deux"
  const inProgress = answers.situation === "en-cours"
  return (
    <section aria-labelledby="loan-estimate-title" className="space-y-4">
      <div className="rounded-[24px] bg-violet p-6 text-white sm:p-8">
        <p id="loan-estimate-title" className="text-sm font-semibold text-white/85 sm:text-base">
          Votre assurance emprunteur à partir de
        </p>
        <p className="mt-1 font-display text-5xl font-extrabold tabular-nums sm:text-6xl">
          {formatMonthly(estimate.monthly)}
          <span className="text-xl font-bold text-white/85 sm:text-2xl"> / mois</span>
        </p>
        <p className="mt-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold">Exemple tarifaire fictif</p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2">
        {together &&
          estimate.perBorrower.map((price, index) => (
            <div key={index === 0 ? "emprunteur" : "co-emprunteur"} className="rounded-[20px] border border-line bg-white p-4">
              <dt className="text-sm text-slate-text">
                {index === 0 ? `Vous (${answers.age} ans)` : `Co-emprunteur (${answers.coAge} ans)`}, assuré à 50 %
              </dt>
              <dd className="mt-1 text-xl font-extrabold text-navy tabular-nums">{formatMonthly(price)} / mois</dd>
            </div>
          ))}
        <div className="rounded-[20px] border border-line bg-white p-4">
          <dt className="text-sm text-slate-text">{inProgress ? "Capital restant dû" : "Montant du prêt"}</dt>
          <dd className="mt-1 text-xl font-extrabold text-navy tabular-nums">{formatEuro(answers.amount)}</dd>
        </div>
        <div className="rounded-[20px] border border-line bg-white p-4">
          <dt className="text-sm text-slate-text">Coût estimé sur {estimate.years} ans</dt>
          <dd className="mt-1 text-xl font-extrabold text-navy tabular-nums">{formatEuro(estimate.totalCost)}</dd>
        </div>
      </dl>

      <div className="rounded-2xl border border-violet/15 bg-lavender px-4 py-3 text-xs text-slate-text sm:text-sm">
        <p className="flex items-center gap-2 font-semibold text-navy">
          <Info className="size-4 shrink-0 text-violet" aria-hidden />
          Hypothèse tarifaire de cette estimation
        </p>
        <ul className="mt-1 list-disc space-y-1 pl-6">
          {LOAN_HYPOTHESES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-2">
          Tarif indicatif, non contractuel. Votre conseiller établit le devis réel selon votre santé, votre profession, le
          tabac et les garanties exigées par votre banque.
        </p>
      </div>
    </section>
  )
}

function ContactCard({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, dispatch, submitContact } = estimator
  const { contact, errors, submission } = state
  const isBusy = submission.status === "submitting"
  const set = (patch: Partial<typeof contact>) => dispatch({ type: "setContact", patch })

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isBusy) void submitContact()
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={isBusy} className="rounded-[24px] border-2 border-violet/25 bg-white p-5 shadow-[0_24px_48px_-32px_rgb(107_47_179/0.6)] sm:p-6">
      <h3 className="text-xl font-extrabold text-navy sm:text-2xl">Obtenez votre devis personnalisé</h3>
      <p className="mt-1 mb-5 text-sm text-slate-text">
        Un conseiller compare les assureurs pour vous et vérifie l'équivalence avec les garanties de votre banque.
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
            Obtenir mon devis gratuitement
          </>
        )}
      </CtaButton>
      <p className="mt-3 text-center text-xs font-semibold text-success">Gratuit et sans engagement</p>
      <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-slate-text">
        <Lock className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
        En envoyant ce formulaire, vous acceptez d'être rappelé par Safe Courtage au sujet de votre assurance emprunteur.
        Données chiffrées, jamais revendues.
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
        Votre demande est bien transmise. Un conseiller Safe Courtage vous rappelle rapidement, du lundi au vendredi de 9h
        à 18h, avec votre devis personnalisé.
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
