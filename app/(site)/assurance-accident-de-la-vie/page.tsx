import { aavLanding } from "@/features/product-landing/configs/aav"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(aavLanding)

export default function AssuranceAccidentViePage() {
  return <ProductLanding config={aavLanding} />
}
