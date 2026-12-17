import { emprunteurLanding } from "@/features/product-landing/configs/emprunteur"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(emprunteurLanding, "/assurance-emprunteur")

/** Dedicated landing page (takes precedence over the generic `[id]` product template). */
export default function AssuranceEmprunteurPage() {
  return <ProductLanding config={emprunteurLanding} />
}
