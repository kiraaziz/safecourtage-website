"use client"

import { ArrowLeft } from "lucide-react"
import { useMemo } from "react"
import { simulateOffers } from "@/lib/fake-comparator"
import { SITE } from "@/lib/site"
import type { QuoteFunnelApi } from "../use-quote-funnel"
import { OfferCard } from "./OfferCard"
import { SimulationNotice } from "./primitives"

export function FunnelOffersStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state, needsSpouse, needsChildren, backToQuestions, startCallback, startEmail } = funnel
  const { insuranceType, beneficiaries, profile, coverageNeeds, childrenBirthYears } = state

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [insuranceType, beneficiaries, birthYear, profile.spouseBirthYear, profile.regimeSocial, profile.postalCode, coverageNeeds, needsSpouse, needsChildren, childrenBirthYears],
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-4 pb-10 sm:px-6 sm:pt-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={backToQuestions}
          className="-ml-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-slate-text transition-colors hover:text-violet focus-visible:ring-3 focus-visible:ring-violet/30 focus-visible:outline-none"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Retour
        </button>
        <SimulationNotice className="text-xs" />
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Vos 3 formules simulées</h2>
        <p className="text-sm text-slate-text">Choisissez comment vous souhaitez être accompagné.</p>
      </div>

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
