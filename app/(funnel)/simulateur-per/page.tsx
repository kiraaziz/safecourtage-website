import { PerSimulator } from "@/features/per-simulator/PerSimulator"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("/simulateur-per", {
  title: "Simulateur PER gratuit – capital retraite et économie d'impôt",
  description:
    "Estimez en 2 minutes votre capital retraite et l'impôt que vous pourriez économiser avec un Plan Épargne Retraite. Gratuit et sans engagement.",
})

/** The site's PER simulator, reached from the PER page buttons; tagged "site" in Analytics and the CRM. */
export default function SimulateurPerPage() {
  return (
    <>
      <h1 className="sr-only">Simulateur Plan Épargne Retraite – Safe Courtage</h1>
      <PerSimulator entry="site" />
    </>
  )
}
