import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { LoanEstimator } from "@/features/loan-estimator/LoanEstimator"

export const metadata: Metadata = {
  title: "Assurance emprunteur : estimation gratuite en 30 secondes",
  description: "Estimez en 30 secondes le prix de votre assurance de prêt immobilier, pour un nouveau prêt ou un prêt en cours.",
  robots: { index: false, follow: false },
}

/**
 * The borrower-insurance ad campaign's estimator: five questions, the estimate at once, then first
 * name and phone. Inside the landing page layout (no link back into the site), tagged "lp-emprunteur".
 */
export default function LpAssuranceEmprunteurPage() {
  return (
    <div className="flex flex-1 flex-col bg-page">
      <h1 className="sr-only">Simulateur assurance emprunteur – Safe Courtage</h1>
      <CallClickTracker entry="lp-emprunteur" />
      <LoanEstimator entry="lp-emprunteur" />
    </div>
  )
}
