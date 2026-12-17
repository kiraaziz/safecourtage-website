import { prevoyanceEntrepriseLanding } from "@/features/product-landing/configs/prevoyanceEntreprise"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(prevoyanceEntrepriseLanding, "/prevoyance-entreprise")

export default function PrevoyanceEntreprisePage() {
  return <ProductLanding config={prevoyanceEntrepriseLanding} />
}
