import { habitationLanding } from "@/features/product-landing/configs/habitation"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(habitationLanding, "/assurance-habitation")

/** Dedicated landing page (takes precedence over the generic `[id]` product template). */
export default function AssuranceHabitationPage() {
  return <ProductLanding config={habitationLanding} />
}
