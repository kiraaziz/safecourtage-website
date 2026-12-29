"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, CircleHelp, Loader2, Sparkles } from "lucide-react"
import { type FormEvent, type ReactNode, useEffect, useRef } from "react"
import type { FunnelEntry } from "@/lib/journey"
import type { ProductConfig } from "@/lib/quote/products"
import {
  AutoBrandQuestion,
  AutoDriverQuestion,
  AutoFormulaQuestion,
  AutoHistoryQuestion,
  AutoParkingQuestion,
  AutoSecondaryQuestion,
  AutoUsageQuestion,
  AutoVehicleQuestion,
} from "./components/AutoQuestions"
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
import { AUTO_ADVANCE, AUTO_STEPS, type QuestionId, STEPS } from "./questions"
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
    case "autoBrand":
      return {
        title: "Quelle est la marque de votre voiture ?",
        why: "Vous la trouvez en rubrique D.1 de la carte grise. Elle permet de retrouver le véhicule chez les assureurs.",
      }
    case "autoVehicle":
      return {
        title: "Quel est votre véhicule ?",
        why: "Le modèle, l'énergie et l'âge du véhicule font partie des premiers critères de prix chez tous les assureurs.",
      }
    case "autoUsage":
      return {
        title: "Comment l'utilisez-vous ?",
        why: "Plus un véhicule roule, plus le risque est élevé. Un véhicule en location (LOA / LLD) doit souvent être assuré tous risques.",
      }
    case "autoParking":
      return {
        title: "Où dort votre voiture ?",
        why: "Le lieu de stationnement la nuit joue sur le risque de vol et de dégradation, donc sur le tarif.",
      }
    case "autoDriver":
      return {
        title: "Le conducteur principal",
        why: "L'âge et l'ancienneté du permis sont demandés par tous les assureurs pour calculer le tarif.",
      }
    case "autoHistory":
      return {
        title: "Vos antécédents",
        why: "Les assureurs vérifient votre relevé d'information : des réponses exactes évitent un tarif modifié ensuite.",
      }
    case "autoSecondary":
      return {
        title: "Un conducteur secondaire ?",
        why: "Déclarer un conducteur régulier le couvre en cas d'accident, et son profil peut changer le tarif.",
      }
    case "autoFormula":
      return {
        title: "Quelle formule souhaitez-vous ?",
        why: "Vous pourrez encore ajuster les garanties et la franchise avec votre conseiller.",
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
    case "autoBrand":
      return <AutoBrandQuestion funnel={funnel} />
    case "autoVehicle":
      return <AutoVehicleQuestion funnel={funnel} />
    case "autoUsage":
      return <AutoUsageQuestion funnel={funnel} />
    case "autoParking":
      return <AutoParkingQuestion funnel={funnel} />
    case "autoDriver":
      return <AutoDriverQuestion funnel={funnel} />
    case "autoHistory":
      return <AutoHistoryQuestion funnel={funnel} />
    case "autoSecondary":
      return <AutoSecondaryQuestion funnel={funnel} />
    case "autoFormula":
      return <AutoFormulaQuestion funnel={funnel} />
  }
}

/** Choice questions show "Continuer" only once answered (keyboard users, or coming back). */
function hasAnswer(funnel: QuoteFunnelApi): boolean {
  const { question, state } = funnel
  if (question === "subject") return state.beneficiaries !== ""
  if (question === "situation") return state.profile.regimeSocial !== ""
  if (question === "autoBrand") return true
  return question === "product" && state.productChosen
}

/** `entry` names the funnel in Analytics and the CRM; a landing page's funnel never links back into the site. */
export function QuoteFunnel({ preset, entry = "site" }: { preset: FunnelPreset; entry?: FunnelEntry }) {
  const funnel = useQuoteFunnel(preset, entry)
  const { state } = funnel

  if (state.phase === "offers") return <FunnelOffersStep funnel={funnel} />
  if (state.phase === "done") return <FunnelDoneStep funnel={funnel} />
  if (state.phase === "contact") return <FunnelContactPhase funnel={funnel} />
  return <FunnelQuestionPhase funnel={funnel} />
}

/** Contact form between the questions and the results: the lead is saved before any price is shown. */
function FunnelContactPhase({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, backToQuestions, submitContact } = funnel
  const { submission } = state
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
          onClick={backToQuestions}
          disabled={isBusy}
          className="-ml-2 mb-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none sm:mb-5"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Retour
        </button>

        <p className="mb-2 flex w-fit items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
          <Sparkles className="size-3.5" aria-hidden />
          Dernière étape
        </p>
        <h2 className="mb-2 text-3xl leading-[1.05] font-extrabold outline-none sm:text-5xl">Vos offres sont prêtes</h2>
        <p className="mb-6 text-sm text-slate-text sm:mb-8 sm:text-base">
          Laissez vos coordonnées pour découvrir nos offres.
        </p>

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
          ) : (
            <>
              <Sparkles className="size-4" aria-hidden />
              Voir mes offres
            </>
          )}
        </CtaButton>
      </form>
    </div>
  )
}

/** Question-by-question phase: product → subject → birth → situation → postal → needs. */
function FunnelQuestionPhase({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, product, needsSpouse, flow, question, step, next, back } = funnel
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

  // Failed validation: bring the first invalid field into view. Only when errors appear (a press on
  // "Continuer"), not while the visitor fixes them, or typing would jump to the next invalid field.
  const errorCount = Object.keys(state.errors).length
  const previousErrorCount = useRef(0)
  const firstError = Object.keys(state.errors)[0]
  useEffect(() => {
    const appeared = errorCount > previousErrorCount.current
    previousErrorCount.current = errorCount
    if (!firstError || !appeared) return
    const field = formRef.current?.querySelector<HTMLElement>(`#${firstError}, [name="${firstError}"]`)
    field?.focus({ preventScroll: true })
    field?.scrollIntoView({ block: "center", behavior: "smooth" })
  }, [firstError, errorCount])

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
            <span className="hidden sm:inline">
              {" "}
              · {state.insuranceType === "auto" && question !== "product" ? AUTO_STEPS[step] : STEPS[step - 1]?.label}
            </span>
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
        {state.index > 0 && (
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
                Continuer
                <ArrowRight className="size-4" aria-hidden />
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
