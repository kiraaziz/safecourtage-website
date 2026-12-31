"use client"

import { ArrowLeft, Loader2, Lock, Sparkles } from "lucide-react"
import { type FormEvent, useEffect, useRef } from "react"
import { CtaButton, FieldError, FieldLabel, TextField } from "@/features/quote-funnel/components/primitives"
/** The contact asked before showing a simulator's result (same fields as the comparator). */
export type GateContact = {
  firstName: string
  lastName: string
  phone: string
  email: string
  comment: string
  website: string
}

export type GateSubmission = { status: "idle" } | { status: "submitting" } | { status: "error"; message: string }

type ContactGateProps = {
  contact: GateContact
  errors: Partial<Record<string, string>>
  submission: GateSubmission
  onChange: (patch: Partial<GateContact>) => void
  onBack: () => void
  onSubmit: () => Promise<void>
  /** e.g. "Votre estimation est prête". */
  title: string
  subtitle: string
  ctaLabel: string
  /** What the visitor agrees to be called back about, e.g. "votre retraite". */
  topic: string
}

/** Last step of a simulator, as in the comparator: the visitor leaves the contact, then sees the result. */
export function ContactGate(props: ContactGateProps) {
  const { contact, errors, submission, onChange: set, onBack, title, subtitle, ctaLabel, topic } = props
  const isBusy = submission.status === "submitting"
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isBusy) void props.onSubmit()
  }

  return (
    <div className="flex flex-1 flex-col">
      <form noValidate onSubmit={onSubmit} aria-busy={isBusy} className="mx-auto w-full max-w-2xl flex-1 px-4 pt-5 pb-10 sm:px-6 sm:pt-10">
        <button
          type="button"
          onClick={onBack}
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
        <h2 ref={headingRef} tabIndex={-1} className="mb-2 text-3xl leading-[1.05] font-extrabold outline-none sm:text-5xl">
          {title}
        </h2>
        <p className="mb-6 text-sm text-slate-text sm:mb-8 sm:text-base">{subtitle}</p>

        <div className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-x-4">
            <TextField
              id="firstName"
              label="Prénom"
              autoComplete="given-name"
              value={contact.firstName}
              onChange={(event) => set({ firstName: event.target.value })}
              error={errors.firstName}
            />
            <TextField
              id="lastName"
              label="Nom"
              autoComplete="family-name"
              value={contact.lastName}
              onChange={(event) => set({ lastName: event.target.value })}
              error={errors.lastName}
            />
            <TextField
              id="phone"
              label="Téléphone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
              value={contact.phone}
              onChange={(event) => set({ phone: event.target.value })}
              error={errors.phone}
              className="col-span-2 sm:col-span-1"
            />
            <TextField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="vous@exemple.fr"
              value={contact.email}
              onChange={(event) => set({ email: event.target.value })}
              error={errors.email}
              className="col-span-2 sm:col-span-1"
            />
            <div className="col-span-2">
              <FieldLabel htmlFor="comment">
                Commentaire <span className="font-normal text-slate-text">(facultatif)</span>
              </FieldLabel>
              <textarea
                id="comment"
                rows={3}
                maxLength={1000}
                placeholder="Une précision pour votre conseiller ?"
                value={contact.comment}
                onChange={(event) => set({ comment: event.target.value })}
                aria-invalid={errors.comment ? true : undefined}
                aria-describedby={errors.comment ? "comment-error" : undefined}
                className="w-full resize-y rounded-2xl border-[1.5px] border-input bg-white px-4 py-3 text-base text-navy outline-none transition placeholder:text-slate-text/60 focus-visible:border-violet focus-visible:ring-3 focus-visible:ring-violet/20 aria-invalid:border-destructive aria-invalid:ring-destructive/15"
              />
              <FieldError id="comment-error" message={errors.comment} />
            </div>
          </div>

          {/* Honeypot — hidden from humans and assistive tech */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Site web
              <input tabIndex={-1} autoComplete="off" value={contact.website} onChange={(event) => set({ website: event.target.value })} />
            </label>
          </div>

          <p className="flex items-center gap-2 text-xs text-slate-text">
            <Lock className="size-3.5 shrink-0 text-success" aria-hidden />
            Données chiffrées, jamais revendues.
          </p>
        </div>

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
              {ctaLabel}
            </>
          )}
        </CtaButton>
        <p className="mt-3 text-xs leading-relaxed text-slate-text">
          En envoyant ce formulaire, vous acceptez d'être rappelé par Safe Courtage au sujet de {topic}.
        </p>
      </form>
    </div>
  )
}
