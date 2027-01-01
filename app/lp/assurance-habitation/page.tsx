import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { HomeEstimator } from "@/features/home-estimator/HomeEstimator"

export const metadata: Metadata = {
  title: "Assurance habitation : votre tarif gratuit en moins d'une minute",
  description: "Locataire ou propriétaire, estimez en moins d'une minute le prix de votre assurance habitation.",
  robots: { index: false, follow: false },
}

/**
 * The home-insurance ad campaign's estimator: five questions, the contact, then the price. Inside the
 * landing page layout (no link back into the site), tagged "lp-habitation".
 */
export default function LpAssuranceHabitationPage() {
  return (
    <div className="flex flex-1 flex-col bg-page">
      <h1 className="sr-only">Simulateur assurance habitation – Safe Courtage</h1>
      <CallClickTracker entry="lp-habitation" />
      <HomeEstimator entry="lp-habitation" />
    </div>
  )
}
