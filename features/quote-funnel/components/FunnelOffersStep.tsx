"use client"

import { ArrowLeft } from "lucide-react"
import { useMemo } from "react"
import { simulateOffers } from "@/lib/fake-comparator"
import { SITE } from "@/lib/site"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { OfferCard } from "./OfferCard"
import { SimulationNotice } from "./primitives"

export function FunnelOffersStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, needsSpouse, backToQuestions, startCallback, startEmail } = funnel
  const { insuranceType, beneficiaries, profile, coverageNeeds } = state

  const offers = useMemo(
    () =>
      simulateOffers({
        insuranceType,
        beneficiaries,
        birthYear: Number(profile.birthYear),
        spouseBirthYear: needsSpouse && profile.spouseBirthYear ? Number(profile.spouseBirthYear) : undefined,
        regimeSocial: profile.regimeSocial,
        postalCode: profile.postalCode,
        coverageNeeds,
        referenceYear: new Date().getFullYear(),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [insuranceType, beneficiaries, profile.birthYear, profile.spouseBirthYear, profile.regimeSocial, profile.postalCode, coverageNeeds, needsSpouse],
  )

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-5 pb-10 sm:px-6 sm:pt-10">
      <button
        type="button"
        onClick={backToQuestions}
        className="-ml-2 mb-5 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Retour
      </button>

      <h2 className="mb-1 text-3xl leading-[1.05] font-extrabold sm:text-4xl">Vos 3 formules simulées</h2>
      <p className="mb-5 text-slate-text">Choisissez comment vous souhaitez être accompagné.</p>

      <SimulationNotice className="mb-5" />

      <section aria-label="Formules simulées" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            phoneHref={SITE.phone.href}
            onCallback={() => startCallback(offer.id)}
            onEmail={() => startEmail(offer.id)}
          />
        ))}
      </section>
    </div>
  )
}
