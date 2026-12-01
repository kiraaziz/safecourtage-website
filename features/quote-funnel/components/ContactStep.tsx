"use client"

import { cn } from "cn"
import { Lock } from "lucide-react"
import { CALLBACK_SLOTS, type CallbackSlot, CIVILITIES } from "@/lib/quote/schema"
import type { ContactForm, QuoteFunnelApi } from "../use-quote-funnel"
import { FieldError, FieldLabel, TextField } from "./primitives"

const CALLBACK_VALUES: readonly string[] = CALLBACK_SLOTS.map((slot) => slot.value)
const isCallbackSlot = (value: string): value is CallbackSlot => CALLBACK_VALUES.includes(value)

export function ContactStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, dispatch } = funnel
  const { contact, errors } = state
  const set = (patch: Partial<ContactForm>) => dispatch({ type: "setContact", patch })

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:gap-x-4">
        <fieldset
          className="col-span-2 sm:col-span-1"
          aria-describedby={errors.civility ? "civility-error" : undefined}>
          <legend className="mb-1 text-xs font-semibold text-navy sm:text-sm">Civilité</legend>
          <div className="flex gap-2">
            {CIVILITIES.map((civility) => {
              const checked = contact.civility === civility
              return (
                <label
                  key={civility}
                  className={cn(
                    "inline-flex h-11 min-w-18 cursor-pointer items-center justify-center rounded-xl border-2 px-4 text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30",
                    checked ? "border-violet bg-lavender text-violet" : "border-border text-navy hover:border-violet/40",
                  )}
                >
                  <input
                    type="radio"
                    name="civility"
                    value={civility}
                    checked={checked}
                    onChange={() => set({ civility })}
                    className="sr-only"
                  />
                  {civility}
                </label>
              )
            })}
          </div>
          <FieldError id="civility-error" message={errors.civility} />
        </fieldset>
        <div className="order-last col-span-2 sm:order-none sm:col-span-1">
          <FieldLabel htmlFor="preferredCallback">Créneau de rappel préféré</FieldLabel>
          <select
            id="preferredCallback"
            value={contact.preferredCallback}
            onChange={(event) => {
              const value = event.target.value
              set({ preferredCallback: isCallbackSlot(value) ? value : "" })
            }}
            aria-invalid={errors.preferredCallback ? true : undefined}
            aria-describedby={errors.preferredCallback ? "preferredCallback-error" : undefined}
            className="h-11 w-full rounded-xl border border-input bg-white px-3.5 text-base text-navy outline-none transition focus-visible:border-violet focus-visible:ring-3 focus-visible:ring-violet/20 aria-invalid:border-destructive"
          >
            <option value="">Choisir un créneau…</option>
            {CALLBACK_SLOTS.map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
          <FieldError id="preferredCallback-error" message={errors.preferredCallback} />
        </div>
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

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-lavender/60 p-3 text-[11px] leading-snug text-slate-text sm:text-xs">
          <input
            id="consent"
            type="checkbox"
            checked={contact.consent}
            onChange={(event) => set({ consent: event.target.checked })}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 accent-violet"
          />
          <span>
            J'accepte que Safe Courtage utilise mes données pour me recontacter au sujet de ma demande (RGPD). Je
            peux retirer mon consentement à tout moment.
          </span>
        </label>
        <FieldError id="consent-error" message={errors.consent} />
      </div>

      <p className="hidden items-center gap-2 text-xs text-slate-text sm:flex">
        <Lock className="size-3.5 shrink-0 text-success" aria-hidden />
        Données chiffrées, jamais revendues. Vos 3 formules s'affichent juste après.
      </p>
    </div>
  )
}
