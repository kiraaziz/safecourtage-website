import { animauxLanding } from "@/features/product-landing/configs/animaux"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(animauxLanding, "/assurance_animaux")

export default function AssuranceAnimauxPage() {
  return <ProductLanding config={animauxLanding} />
}
