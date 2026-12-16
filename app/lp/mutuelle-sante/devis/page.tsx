import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { QuoteFunnel } from "@/features/quote-funnel/QuoteFunnel"
import { PRODUCTS } from "@/lib/quote/products"

export const metadata: Metadata = {
  title: "Devis mutuelle santé gratuit | Safe Courtage",
  robots: { index: false, follow: false },
}

/**
 * The ad campaign's own quote funnel: same questions as /devis, but inside the landing
 * page layout (no link back into the site) and tagged "lp-mutuelle-sante" in Analytics and the CRM.
 */
export default async function LpMutuelleSanteDevisPage({ searchParams }: PageProps<"/lp/mutuelle-sante/devis">) {
  const { beneficiaries } = await searchParams
  const presetSubject = PRODUCTS.sante.subject.options.some((option) => option.value === beneficiaries)
    ? String(beneficiaries)
    : undefined

  return (
    <div className="flex flex-1 flex-col bg-page">
      <h1 className="sr-only">Devis mutuelle santé gratuit – Safe Courtage</h1>
      <CallClickTracker entry="lp-mutuelle-sante" />
      <QuoteFunnel
        entry="lp-mutuelle-sante"
        preset={{ insuranceType: "sante", askProduct: false, beneficiaries: presetSubject }}
      />
    </div>
  )
}
