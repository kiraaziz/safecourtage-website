"use client"

import { ContactGate } from "@/features/lead-contact/ContactGate"
import type { PerSimulatorApi } from "../use-per-simulator"

/** Last step: the visitor leaves the contact, then sees the simulation. */
export function PerContact({ simulator }: { simulator: PerSimulatorApi }) {
  const { state, dispatch, back, submitContact } = simulator
  return (
    <ContactGate
      contact={state.contact}
      errors={state.errors}
      submission={state.submission}
      onChange={(patch) => dispatch({ type: "setContact", patch })}
      onBack={back}
      onSubmit={submitContact}
      title="Votre simulation est prête"
      subtitle="Laissez vos coordonnées pour découvrir votre capital retraite et votre économie d'impôt."
      ctaLabel="Voir ma simulation"
      topic="votre retraite"
    />
  )
}
