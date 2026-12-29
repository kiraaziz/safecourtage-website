import type { Metadata } from "next"
import { CallClickTracker } from "@/features/analytics/CallClickTracker"
import { QuoteFunnel } from "@/features/quote-funnel/QuoteFunnel"
import { AUTO_BRANDS } from "@/lib/quote/auto"

export const metadata: Metadata = {
  title: "Devis assurance auto gratuit",
  robots: { index: false, follow: false },
}

/**
 * The car ad campaign's own quote funnel: the detailed auto questions, inside the landing
 * page layout (no link back into the site) and tagged "lp-assurance-auto" in Analytics and the CRM.
 * `?marque=Renault` (a brand tapped on the landing page) skips the brand question.
 */
export default async function LpAssuranceAutoDevisPage({ searchParams }: PageProps<"/lp/assurance-auto/devis">) {
  const { marque } = await searchParams
  const autoBrand = (AUTO_BRANDS as readonly string[]).find((brand) => brand === marque)

  return (
    <div className="flex flex-1 flex-col bg-page">
      <h1 className="sr-only">Devis assurance auto gratuit – Safe Courtage</h1>
      <CallClickTracker entry="lp-assurance-auto" />
      <QuoteFunnel entry="lp-assurance-auto" preset={{ insuranceType: "auto", askProduct: false, autoBrand }} />
    </div>
  )
}
