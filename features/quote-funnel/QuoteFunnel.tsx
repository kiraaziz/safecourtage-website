"use client"

import { cn } from "cn"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import type { InsuranceType } from "@/lib/quote/products"
import { ContactStep } from "./components/ContactStep"
import { NeedsStep } from "./components/NeedsStep"
import { ProfileStep } from "./components/ProfileStep"
import { CtaButton, GhostButton } from "./components/primitives"
import { SubjectStep } from "./components/SubjectStep"
import { STEPS, type StepNumber, useQuoteFunnel } from "./use-quote-funnel"

const STEP_TITLES: Record<Exclude<StepNumber, 1>, string> = {
  2: "Votre profil & situation",
  3: "Vos besoins de couverture",
  4: "Où recevoir vos résultats ?",
}

/**
 * Viewport-fitting card: the header (progress) and footer (navigation) stay
 * pinned; only the step body scrolls, and only if a very small screen needs it.
 */
export function QuoteFunnel({ initialType = "sante", className }: { initialType?: InsuranceType; className?: string }) {
  const funnel = useQuoteFunnel(initialType)
  const { state, product, next, back, submit } = funnel
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const lastStep = useRef(state.step)

  // On step change: reset the body scroll and move focus to the new title.
  useEffect(() => {
    if (lastStep.current === state.step) return
    lastStep.current = state.step
    bodyRef.current?.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [state.step])

  // On failed validation: bring the first invalid field into view inside the card.
  const firstError = Object.keys(state.errors)[0]
  useEffect(() => {
    if (!firstError) return
    const field = bodyRef.current?.querySelector<HTMLElement>(`#${firstError}, [name="${firstError}"]`)
    field?.focus({ preventScroll: true })
    field?.scrollIntoView({ block: "center", behavior: "smooth" })
  }, [firstError])

  const title = state.step === 1 ? product.subject.title : STEP_TITLES[state.step]
  const progress = (state.step / STEPS.length) * 100
  const isBusy = state.submission.status === "submitting" || state.submission.status === "redirecting"

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isBusy) return
    if (state.step === 4) void submit()
    else next()
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-busy={isBusy}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-xl shadow-navy/5 sm:rounded-4xl",
        className,
      )}
    >
      {/* Progress header */}
      <div className="shrink-0 border-b border-border px-4 pt-4 pb-3 sm:px-8">
        <div className="flex items-center justify-between gap-4 text-xs sm:text-sm">
          <p className="font-semibold text-violet">
            Étape {state.step} sur {STEPS.length}
          </p>
          <p className="text-slate-text">{STEPS[state.step - 1]?.label}</p>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-lavender-strong sm:h-2"
          role="progressbar"
          aria-label="Progression du devis"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={state.step}
        >
          <motion.div
            className="h-full rounded-full bg-violet"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Step body */}
      <div ref={bodyRef} className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4 sm:px-8 sm:py-5">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mb-3 text-xl font-bold tracking-tight outline-none sm:mb-4 sm:text-2xl"
        >
          {title}
        </h2>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={state.step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {state.step === 1 && <SubjectStep funnel={funnel} />}
            {state.step === 2 && <ProfileStep funnel={funnel} />}
            {state.step === 3 && <NeedsStep funnel={funnel} />}
            {state.step === 4 && <ContactStep funnel={funnel} />}
          </motion.div>
        </AnimatePresence>

        {state.submission.status === "error" && (
          <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
            {state.submission.message}
          </p>
        )}
      </div>

      {/* Navigation — always visible */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border bg-white px-4 py-3 sm:px-8 sm:py-4">
        {state.step > 1 ? (
          <GhostButton type="button" onClick={back} disabled={isBusy}>
            <ArrowLeft className="size-4" aria-hidden />
            Retour
          </GhostButton>
        ) : (
          <p className="text-[11px] leading-snug text-slate-text sm:text-xs">
            Gratuit
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> · </span>
            sans engagement
          </p>
        )}

        <CtaButton type="submit" disabled={isBusy} className="whitespace-nowrap">
          {state.step === 4 ? (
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
              {state.step === 1 ? "Obtenir mon tarif" : "Continuer"}
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </CtaButton>
      </div>
    </form>
  )
}
