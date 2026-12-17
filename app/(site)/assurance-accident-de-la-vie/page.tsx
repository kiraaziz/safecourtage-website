import { aavLanding } from "@/features/product-landing/configs/aav"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(aavLanding, "/assurance-accident-de-la-vie")

export default function AssuranceAccidentViePage() {
  return <ProductLanding config={aavLanding} />
}
