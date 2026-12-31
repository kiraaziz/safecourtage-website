import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { PerSimulator } from "@/features/per-simulator/PerSimulator"

export const metadata: Metadata = {
  title: "Simulateur Plan Épargne Retraite (PER) gratuit",
  description: "Estimez en 30 secondes votre capital retraite et l'impôt que vous pourriez économiser avec un PER.",
  robots: { index: false, follow: false },
}

/**
 * The PER ad campaign's simulator: five questions, the simulation at once, then first name and phone.
 * Inside the landing page layout (no link back into the site), tagged "lp-per" in Analytics and the CRM.
 */
export default function LpPlanEpargneRetraitePage() {
  return (
    <div className="flex flex-1 flex-col bg-page">
      <h1 className="sr-only">Simulateur Plan Épargne Retraite – Safe Courtage</h1>
      <CallClickTracker entry="lp-per" />
      <PerSimulator entry="lp-per" />
    </div>
  )
}
