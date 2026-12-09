"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, BadgeCheck, CircleHelp, Loader2, Mail, Sparkles } from "lucide-react"
import { type FormEvent, type ReactNode, useEffect, useRef } from "react"
import type { ProductConfig } from "@/lib/quote/products"
import { ContactStep } from "./components/ContactStep"
import { FunnelDoneStep } from "./components/FunnelDoneStep"
import { FunnelOffersStep } from "./components/FunnelOffersStep"
import { NeedsStep } from "./components/NeedsStep"
import { CtaButton } from "./components/primitives"
import {
  BirthQuestion,
  PostalQuestion,
  ProductQuestion,
  SituationQuestion,
  SubjectQuestion,
} from "./components/Questions"
import { AUTO_ADVANCE, type QuestionId, STEPS } from "./questions"
import { type FunnelPreset, type QuoteFunnelApi, useQuoteFunnel } from "./use-quote-funnel"

type QuestionCopy = { title: string; why: string }

function questionCopy(question: QuestionId, product: ProductConfig, needsSpouse: boolean): QuestionCopy {
  const isHealth = product.type === "sante"
  switch (question) {
    case "product":
      return {
        title: "Quelle assurance souhaitez-vous comparer ?",
        why: "Chaque assurance a ses propres critères : nous adaptons les questions suivantes à votre choix.",
      }
    case "subject":
      return {
        title: product.subject.title,
        why: isHealth
          ? "Le nombre de personnes couvertes détermine le type de formule et son tarif."
          : "Cette information permet de sélectionner les formules adaptées à votre besoin.",
      }
    case "birth":
      return {
        title: needsSpouse ? "Quelles sont vos années de naissance ?" : "Quelle est votre année de naissance ?",
        why: "L'âge fait partie des principaux critères utilisés par les assureurs pour calculer un tarif.",
      }
    case "situation":
      return {
        title: `Quel est votre ${product.situation.label.toLowerCase()} ?`,
        why: isHealth
          ? "Votre régime détermine les remboursements de base de la Sécurité sociale, et donc le complément utile."
          : "Votre situation permet d'ajuster les garanties et le tarif à votre profil.",
      }
    case "postal":
      return {
        title: "Quel est votre code postal ?",
        why: "Les tarifs varient selon la zone géographique, notamment en raison du coût local des prestations.",
      }
    case "needs":
      return {
        title: "Quel niveau de garanties souhaitez-vous ?",
        why: "Choisissez un niveau par poste. Vous pourrez encore l'ajuster lors de votre échange avec un conseiller.",
      }
  }
}

function QuestionBody({ question, funnel }: { question: QuestionId; funnel: QuoteFunnelApi }): ReactNode {
  switch (question) {
    case "product":
      return <ProductQuestion funnel={funnel} />
    case "subject":
      return <SubjectQuestion funnel={funnel} />
    case "birth":
      return <BirthQuestion funnel={funnel} />
    case "situation":
      return <SituationQuestion funnel={funnel} />
    case "postal":
      return <PostalQuestion funnel={funnel} />
    case "needs":
      return <NeedsStep funnel={funnel} />
  }
}

/** Choice questions show "Continuer" only once answered (keyboard users, or coming back). */
function hasAnswer(funnel: QuoteFunnelApi): boolean {
  const { question, state } = funnel
  if (question === "subject") return state.beneficiaries !== ""
  if (question === "situation") return state.profile.regimeSocial !== ""
  return question === "product" && state.productChosen
}

export function QuoteFunnel({ preset }: { preset: FunnelPreset }) {
  const funnel = useQuoteFunnel(preset)
  const { state } = funnel

  if (state.phase === "offers") return <FunnelOffersStep funnel={funnel} />
  if (state.phase === "done") return <FunnelDoneStep funnel={funnel} />
  if (state.phase === "contact") return <FunnelContactPhase funnel={funnel} />
  return <FunnelQuestionPhase funnel={funnel} />
}

/** Contact-info form shown when the visitor chooses "Être rappelé" or "Recevoir par e-mail". */
function FunnelContactPhase({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, backToOffers, submitContact } = funnel
  const { contactIntent, submission } = state
  const isBusy = submission.status === "submitting"

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isBusy) return
    void submitContact()
  }

  return (
    <div className="flex flex-1 flex-col">
      <form
        noValidate
        onSubmit={onSubmit}
        aria-busy={isBusy}
        className="mx-auto w-full max-w-2xl flex-1 px-4 pt-5 pb-10 sm:px-6 sm:pt-10"
      >
        <button
          type="button"
          onClick={backToOffers}
          disabled={isBusy}
          className="-ml-2 mb-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none sm:mb-5"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Retour
        </button>

        <h2 className="mb-6 text-3xl leading-[1.05] font-extrabold outline-none sm:mb-8 sm:text-5xl">
          {contactIntent === "callback"
            ? "Être rappelé gratuitement"
            : "Recevoir mon devis par e-mail"}
        </h2>

        <ContactStep funnel={funnel} />

        {submission.status === "error" && (
          <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
            {submission.message}
          </p>
        )}

        <CtaButton type="submit" disabled={isBusy} className="mt-6 w-full whitespace-nowrap sm:w-auto">
          {isBusy ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Envoi en cours…
            </>
          ) : contactIntent === "email" ? (
            <>
              <Mail className="size-4" aria-hidden />
              Envoyer mon devis
            </>
          ) : (
            <>
              <Sparkles className="size-4" aria-hidden />
              Confirmer ma demande
            </>
          )}
        </CtaButton>
      </form>
    </div>
  )
}

/** Question-by-question phase: product → subject → birth → situation → postal → needs. */
function FunnelQuestionPhase({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, product, needsSpouse, flow, question, step, isLast, next, back } = funnel
  const formRef = useRef<HTMLFormElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const lastQuestion = useRef(question)

  // New question: back to top, focus its title.
  useEffect(() => {
    if (lastQuestion.current === question) return
    lastQuestion.current = question
    window.scrollTo({ top: 0 })
    if (!formRef.current?.querySelector("[autofocus]")) headingRef.current?.focus({ preventScroll: true })
  }, [question])

  // Failed validation: bring the first invalid field into view.
  const firstError = Object.keys(state.errors)[0]
  useEffect(() => {
    if (!firstError) return
    const field = formRef.current?.querySelector<HTMLElement>(`#${firstError}, [name="${firstError}"]`)
    field?.focus({ preventScroll: true })
    field?.scrollIntoView({ block: "center", behavior: "smooth" })
  }, [firstError])

  const copy = questionCopy(question, product, needsSpouse)
  const isBusy = state.submission.status === "submitting"
  const showContinue = !AUTO_ADVANCE.has(question) || hasAnswer(funnel)
  const progress = ((state.index + 1) / flow.length) * 100

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isBusy) return
    next()
  }

  return (
    <div className="flex flex-1 flex-col">
      {/* Progress bar — pinned just below the funnel header */}
      <div className="sticky top-14 z-30 border-b border-border bg-white/95 backdrop-blur sm:top-16">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-2.5 sm:px-6">
          <p className="shrink-0 text-xs text-slate-text sm:text-sm">
            <span className="font-semibold text-navy">Étape {step}/{STEPS.length}</span>
            <span className="hidden sm:inline"> · {STEPS[step - 1]?.label}</span>
          </p>
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-lavender-strong"
            role="progressbar"
            aria-label="Progression du devis"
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

      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        aria-busy={isBusy}
        className="mx-auto w-full max-w-2xl flex-1 px-4 pt-5 pb-10 sm:px-6 sm:pt-10"
      >
        {state.index === 0 ? (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-violet/15 bg-lavender px-4 py-3 sm:mb-8">
            <BadgeCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
            <div>
              <p className="text-sm font-bold text-navy sm:text-base">Gratuit, sans frais et sans engagement.</p>
              <p className="text-xs text-slate-text sm:text-sm">
                Comparez nos formules en 2 minutes, un conseiller confirme ensuite votre tarif.
              </p>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={back}
            disabled={isBusy}
            className="-ml-2 mb-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none sm:mb-5"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </button>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={question}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="mb-6 text-3xl leading-[1.05] font-extrabold outline-none sm:mb-8 sm:text-5xl"
            >
              {/* non-breaking hyphen: "souhaitez-vous" never splits across lines */}
              {copy.title.replace(/-/g, "‑")}
            </h2>

            <QuestionBody question={question} funnel={funnel} />

            {state.submission.status === "error" && (
              <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                {state.submission.message}
              </p>
            )}

            {showContinue && (
              <CtaButton type="submit" disabled={isBusy} className="mt-6 w-full whitespace-nowrap sm:w-auto">
                {isLast ? (
                  isBusy ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Calcul en cours…
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-4" aria-hidden />
                      Voir mes formules
                    </>
                  )
                ) : (
                  <>
                    Continuer
                    <ArrowRight className="size-4" aria-hidden />
                  </>
                )}
              </CtaButton>
            )}

            <div className="mt-8 max-w-xl">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-violet">
                <CircleHelp className="size-4" aria-hidden />
                Pourquoi cette question ?
              </p>
              <p className="mt-1 text-sm text-slate-text">{copy.why}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </form>

    </div>
  )
}
