import { HomeEstimator } from "@/features/home-estimator/HomeEstimator"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("/simulateur-habitation", {
  title: "Simulateur assurance habitation gratuit – tarif en moins d'une minute",
  description:
    "Locataire ou propriétaire, estimez en moins d'une minute le prix de votre assurance habitation, appartement ou maison. Gratuit et sans engagement.",
})

/** The site's quick home-insurance estimator, reached from the home insurance page buttons; tagged "site". */
export default function SimulateurHabitationPage() {
  return (
    <>
      <h1 className="sr-only">Simulateur assurance habitation – Safe Courtage</h1>
      <HomeEstimator entry="site" />
    </>
  )
}
