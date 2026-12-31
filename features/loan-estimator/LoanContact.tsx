"use client"

import { ContactGate } from "@/features/lead-contact/ContactGate"
import type { LoanEstimatorApi } from "./use-loan-estimator"

/** Last step: the visitor leaves the contact, then sees the estimate. */
export function LoanContact({ estimator }: { estimator: LoanEstimatorApi }) {
  const { state, dispatch, back, submitContact } = estimator
  return (
    <ContactGate
      contact={state.contact}
      errors={state.errors}
      submission={state.submission}
      onChange={(patch) => dispatch({ type: "setContact", patch })}
      onBack={back}
      onSubmit={submitContact}
      title="Votre estimation est prête"
      subtitle="Laissez vos coordonnées pour découvrir votre tarif."
      ctaLabel="Voir mon estimation"
      topic="votre assurance emprunteur"
    />
  )
}
