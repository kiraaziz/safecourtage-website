import { prevoyanceLanding } from "@/features/product-landing/configs/prevoyance"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(prevoyanceLanding)

export default function AssurancePrevoyancePage() {
  return <ProductLanding config={prevoyanceLanding} />
}
