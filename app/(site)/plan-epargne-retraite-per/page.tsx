import { perLanding } from "@/features/product-landing/configs/per"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(perLanding, "/plan-epargne-retraite-per")

export default function PlanEpargneRetraitePage() {
  return <ProductLanding config={perLanding} />
}
