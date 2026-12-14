import { santeLanding } from "@/features/product-landing/configs/sante"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(santeLanding)

export default function MutuelleSantePage() {
  return <ProductLanding config={santeLanding} />
}
