import { santeLanding } from "@/features/product-landing/configs/sante"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(santeLanding)

/** Dedicated landing page (takes precedence over the generic `[id]` product template). */
export default function MutuelleSantePage() {
  return <ProductLanding config={santeLanding} />
}
