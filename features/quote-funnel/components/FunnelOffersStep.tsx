"use client"

import { cn } from "cn"
import { ArrowLeft, CheckCircle2, Loader2, Mail, PhoneCall } from "lucide-react"
import { type FormEvent, useMemo, useState } from "react"
import { formatMonthlyPrice, type OfferId, type SimulatedOffer, simulateOffers } from "@/lib/fake-comparator"
import { callbackDays } from "@/lib/quote/callback-days"
import { SITE } from "@/lib/site"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { OfferCard } from "./OfferCard"
import { CtaButton, SimulationNotice, TextField } from "./primitives"

type FollowUpChannel = "callback" | "email"

/** Results, shown once the lead is saved. Each offer leads to a callback day or the quote by email. */
export function FunnelOffersStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, needsSpouse, needsChildren } = funnel
  const { insuranceType, beneficiaries, profile, coverageNeeds, childrenBirthYears, contact } = state
  const [request, setRequest] = useState<{ offerId: OfferId; channel: FollowUpChannel } | null>(null)

  const referenceYear = new Date().getFullYear()
  // When birth year is not asked (e.g. habitation), fall back to age 40 so the
  // simulator produces a sensible base price without crashing on 0.
  const birthYear = profile.birthYear ? Number(profile.birthYear) : referenceYear - 40

  const offers = useMemo(
    () =>
      simulateOffers({
        insuranceType,
        beneficiaries,
        birthYear,
        spouseBirthYear: needsSpouse && profile.spouseBirthYear ? Number(profile.spouseBirthYear) : undefined,
        childrenBirthYears: needsChildren ? childrenBirthYears.filter(Boolean).map(Number) : undefined,
        regimeSocial: profile.regimeSocial,
        postalCode: profile.postalCode,
        coverageNeeds,
        referenceYear,
      }),
    [insuranceType, beneficiaries, birthYear, profile.spouseBirthYear, profile.regimeSocial, profile.postalCode, coverageNeeds, needsSpouse, needsChildren, childrenBirthYears, referenceYear],
  )

  const chosen = request ? offers.find((offer) => offer.id === request.offerId) : undefined
  if (request && chosen) {
    return (
      <FollowUpPanel
        funnel={funnel}
        offer={chosen}
        channel={request.channel}
        onBack={() => {
          funnel.dispatch({ type: "setErrors", errors: {} })
          setRequest(null)
        }}
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-4 pb-10 sm:px-6 sm:pt-6">
      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-navy">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
        <p>
          <span className="font-bold">Merci {contact.firstName}, votre demande est enregistrée.</span> Choisissez une
          formule : un conseiller vous rappelle le jour de votre choix, ou recevez le devis par e-mail.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Vos 3 formules simulées</h2>
        <SimulationNotice className="text-xs" />
      </div>

      <section aria-label="Formules simulées" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            phoneHref={SITE.phone.href}
            onCallback={() => setRequest({ offerId: offer.id, channel: "callback" })}
            onEmail={() => setRequest({ offerId: offer.id, channel: "email" })}
          />
        ))}
      </section>
    </div>
  )
}

/** Second step on the results: the callback day, or a check of the email address already given. */
function FollowUpPanel({
  funnel,
  offer,
  channel,
  onBack,
}: {
  funnel: QuoteFunnelApi
  offer: SimulatedOffer
  channel: FollowUpChannel
  onBack: () => void
}) {
  const { state, dispatch, choosePlan } = funnel
  const { contact, errors, submission } = state
  const days = useMemo(() => callbackDays(new Date()), [])
  const [callbackDate, setCallbackDate] = useState(days[0]?.value ?? "")
  const isBusy = submission.status === "submitting"

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isBusy) return
    void choosePlan(offer.id, channel === "callback" ? { channel, callbackDate } : { channel })
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={isBusy} className="mx-auto w-full max-w-2xl px-4 pt-5 pb-10 sm:px-6 sm:pt-10">
      <button
        type="button"
        onClick={onBack}
        disabled={isBusy}
        className="-ml-2 mb-3 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none sm:mb-5"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Voir les autres formules
      </button>

      <p className="mb-2 w-fit rounded-full bg-lavender px-3 py-1 text-xs font-bold text-violet">
        {offer.name} · {formatMonthlyPrice(offer.monthlyPrice)}/mois*
      </p>

      {channel === "callback" ? (
        <fieldset>
          <legend className="mb-6 text-3xl leading-[1.05] font-extrabold sm:mb-8 sm:text-5xl">
            Quel jour souhaitez-vous être rappelé ?
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {days.map((day) => (
              <label
                key={day.value}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-xl border-2 px-3 py-3 text-center text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30",
                  callbackDate === day.value
                    ? "border-violet bg-lavender text-violet"
                    : "border-border bg-white text-navy hover:border-violet/50",
                )}
              >
                <input
                  type="radio"
                  name="callbackDate"
                  value={day.value}
                  checked={callbackDate === day.value}
                  onChange={() => setCallbackDate(day.value)}
                  className="sr-only"
                />
                {day.label}
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-text">
            Un conseiller vous appelle au {contact.phone}, {SITE.hours}.
          </p>
        </fieldset>
      ) : (
        <>
          <h2 className="mb-2 text-3xl leading-[1.05] font-extrabold sm:text-5xl">Recevoir mon devis par e-mail</h2>
          <p className="mb-6 text-sm text-slate-text sm:mb-8 sm:text-base">
            Vérifiez votre adresse : vos 3 formules y seront envoyées.
          </p>
          <TextField
            id="email"
            label="Adresse e-mail"
            type="email"
            autoComplete="email"
            value={contact.email}
            onChange={(event) => dispatch({ type: "setContact", patch: { email: event.target.value } })}
            error={errors.email}
          />
        </>
      )}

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
        ) : channel === "callback" ? (
          <>
            <PhoneCall className="size-4" aria-hidden />
            Confirmer mon rappel
          </>
        ) : (
          <>
            <Mail className="size-4" aria-hidden />
            Envoyer mon devis
          </>
        )}
      </CtaButton>
    </form>
  )
}
