import { ijhLanding } from "@/features/product-landing/configs/ijh"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(ijhLanding)

export default function AssuranceIjhPage() {
  return <ProductLanding config={ijhLanding} />
}
