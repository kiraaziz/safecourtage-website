import { mutuelleCollectiveLanding } from "@/features/product-landing/configs/mutuelleCollective"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(mutuelleCollectiveLanding, "/mutuelle-collective")

export default function MutuelleCollectivePage() {
  return <ProductLanding config={mutuelleCollectiveLanding} />
}
