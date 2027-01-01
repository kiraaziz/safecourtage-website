"use client"

import { ContactGate } from "@/features/lead-contact/ContactGate"
import type { HomeEstimatorApi } from "./use-home-estimator"

/** Last step: the visitor leaves the contact, then sees the price. */
export function HomeContact({ estimator }: { estimator: HomeEstimatorApi }) {
  const { state, dispatch, back, submitContact } = estimator
  return (
    <ContactGate
      contact={state.contact}
      errors={state.errors}
      submission={state.submission}
      onChange={(patch) => dispatch({ type: "setContact", patch })}
      onBack={back}
      onSubmit={submitContact}
      title="Votre tarif est prêt"
      subtitle="Laissez vos coordonnées pour découvrir le prix de votre assurance habitation."
      ctaLabel="Voir mon tarif"
      topic="votre assurance habitation"
    />
  )
}
