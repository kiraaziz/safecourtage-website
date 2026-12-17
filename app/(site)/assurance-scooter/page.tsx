import { scooterLanding } from "@/features/product-landing/configs/scooter"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(scooterLanding, "/assurance-scooter")

export default function AssuranceScooterPage() {
  return <ProductLanding config={scooterLanding} />
}
