import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { DesignConseiller } from "@/features/lp/mutuelle-sante/DesignConseiller"

export const metadata: Metadata = {
  title: "Mutuelle Santé — Économisez jusqu'à -30% | Safe Courtage",
  description: "Comparez les meilleures mutuelles santé et économisez jusqu'à 30%. Devis gratuit en 2 minutes, sans engagement.",
  robots: { index: false, follow: false },
}

export default function LpMutuelleSantePage() {
  return (
    <>
      <CallClickTracker entry="lp-mutuelle-sante" />
      <DesignConseiller />
    </>
  )
}
