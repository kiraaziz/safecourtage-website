"use client"

import { cn } from "cn"
import { ArrowLeft, CheckCircle2, Loader2, Mail, PhoneCall } from "lucide-react"
import { type FormEvent, useMemo, useState } from "react"
import { formatMonthlyPrice, type OfferId, type SimulatedOffer, simulateOffers } from "@/lib/fake-comparator"
import { autoDetailsSchema } from "@/lib/quote/auto"
import { CALLBACK_SLOTS, type CallbackSlot } from "@/lib/quote/schema"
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

  // Car quotes: the tarificateur answers price the three formulas.
  const auto = useMemo(() => {
    if (insuranceType !== "auto") return undefined
    const parsed = autoDetailsSchema.safeParse(state.auto)
    return parsed.success ? parsed.data : undefined
  }, [insuranceType, state.auto])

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
        auto,
      }),
    [auto, insuranceType, beneficiaries, birthYear, profile.spouseBirthYear, profile.regimeSocial, profile.postalCode, coverageNeeds, needsSpouse, needsChildren, childrenBirthYears, referenceYear],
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
          formule : un conseiller vous rappelle sur le créneau de votre choix, ou recevez le devis par e-mail.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          {insuranceType === "auto" && (
            <p className="mb-1 text-xs font-bold tracking-wide text-violet uppercase">Simulation automobile · Prix fictifs</p>
          )}
          <h2 className="text-2xl font-extrabold sm:text-3xl">Vos 3 formules simulées</h2>
        </div>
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
  const { state, choosePlan } = funnel
  const { contact, errors, submission } = state
  const [callbackSlot, setCallbackSlot] = useState<CallbackSlot>("des-que-possible")
  const [confirmEmail, setConfirmEmail] = useState("")
  const [confirmError, setConfirmError] = useState<string>()
  const isBusy = submission.status === "submitting"

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isBusy) return
    if (channel === "email") {
      const typed = confirmEmail.trim().toLowerCase()
      if (!typed) return setConfirmError("Saisissez à nouveau votre adresse e-mail")
      if (typed !== contact.email.trim().toLowerCase()) return setConfirmError("Les deux adresses ne correspondent pas")
      setConfirmError(undefined)
    }
    void choosePlan(offer.id, channel === "callback" ? { channel, callbackSlot } : { channel })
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
            Quand souhaitez-vous être rappelé ?
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {CALLBACK_SLOTS.map((slot) => (
              <label
                key={slot.value}
                className={cn(
                  "flex cursor-pointer items-center justify-center rounded-xl border-2 px-3 py-3 text-center text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-violet/30",
                  callbackSlot === slot.value
                    ? "border-violet bg-lavender text-violet"
                    : "border-border bg-white text-navy hover:border-violet/50",
                )}
              >
                <input
                  type="radio"
                  name="callbackSlot"
                  value={slot.value}
                  checked={callbackSlot === slot.value}
                  onChange={() => setCallbackSlot(slot.value)}
                  className="sr-only"
                />
                {slot.label}
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-text">
            Un conseiller vous appelle depuis le <strong className="whitespace-nowrap text-navy">{SITE.phone.display}</strong>.
          </p>
        </fieldset>
      ) : (
        <>
          <h2 className="mb-2 text-3xl leading-[1.05] font-extrabold sm:text-5xl">Recevoir mon devis par e-mail</h2>
          <p className="mb-6 text-sm text-slate-text sm:mb-8 sm:text-base">
            Vos 3 formules seront envoyées à l'adresse indiquée :
          </p>
          <p className="mb-6 rounded-2xl bg-lavender px-4 py-3 text-base font-semibold break-all text-navy">{contact.email}</p>
          <TextField
            id="confirm-email"
            label="Confirmez votre adresse e-mail"
            type="email"
            autoComplete="off"
            placeholder="Saisissez-la à nouveau"
            value={confirmEmail}
            onChange={(event) => {
              setConfirmEmail(event.target.value)
              setConfirmError(undefined)
            }}
            onPaste={(event) => event.preventDefault()}
            error={confirmError ?? errors.email}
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
            Valider
          </>
        )}
      </CtaButton>
    </form>
  )
}
