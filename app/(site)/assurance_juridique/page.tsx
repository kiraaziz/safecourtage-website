import { juridiqueLanding } from "@/features/product-landing/configs/juridique"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(juridiqueLanding)

export default function AssuranceJuridiquePage() {
  return <ProductLanding config={juridiqueLanding} />
}
