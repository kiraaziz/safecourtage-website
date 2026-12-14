import { vehiculeProLanding } from "@/features/product-landing/configs/vehiculePro"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(vehiculeProLanding)

export default function AssuranceVehiculeProPage() {
  return <ProductLanding config={vehiculeProLanding} />
}
