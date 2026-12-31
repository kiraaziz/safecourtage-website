import { LoanEstimator } from "@/features/loan-estimator/LoanEstimator"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("/simulateur-emprunteur", {
  title: "Simulateur assurance emprunteur gratuit – estimation en 30 secondes",
  description:
    "Estimez en 30 secondes le prix de votre assurance de prêt immobilier, pour un nouveau prêt ou un prêt en cours. Gratuit et sans engagement.",
})

/** The site's quick borrower-insurance estimator, reached from the borrower page buttons; tagged "site". */
export default function SimulateurEmprunteurPage() {
  return (
    <>
      <h1 className="sr-only">Simulateur assurance emprunteur – Safe Courtage</h1>
      <LoanEstimator entry="site" />
    </>
  )
}
