import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { AutoLanding } from "@/features/lp/assurance-auto/AutoLanding"

export const metadata: Metadata = {
  title: "Assurance auto — Comparez les meilleurs tarifs",
  description: "Comparez les assurances auto de plusieurs assureurs. Devis gratuit en 3 minutes, sans engagement.",
  robots: { index: false, follow: false },
}

export default function LpAssuranceAutoPage() {
  return (
    <>
      <CallClickTracker entry="lp-assurance-auto" />
      <AutoLanding />
    </>
  )
}
