import { autoLanding } from "@/features/product-landing/configs/auto"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(autoLanding, "/assurance_auto")

/** Dedicated landing page (takes precedence over the generic `[id]` product template). */
export default function AssuranceAutoPage() {
  return <ProductLanding config={autoLanding} />
}
