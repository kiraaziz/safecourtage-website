import { seniorLanding } from "@/features/product-landing/configs/senior"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(seniorLanding, "/mutuelle-senior")

export default function MutuelleSeniorPage() {
  return <ProductLanding config={seniorLanding} />
}
