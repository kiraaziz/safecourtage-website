"use client"

import { Lock } from "lucide-react"
import type { ContactForm, QuoteFunnelApi } from "../use-quote-funnel"
import { FieldError, FieldLabel, TextField } from "./primitives"

export function ContactStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, dispatch } = funnel
  const { contact, errors } = state
  const set = (patch: Partial<ContactForm>) => dispatch({ type: "setContact", patch })

  return (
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
          <input
            tabIndex={-1}
            autoComplete="off"
            value={contact.website}
            onChange={(event) => set({ website: event.target.value })}
          />
        </label>
      </div>

      <p className="flex items-center gap-2 text-xs text-slate-text">
        <Lock className="size-3.5 shrink-0 text-success" aria-hidden />
        Données chiffrées, jamais revendues.
      </p>
    </div>
  )
}
