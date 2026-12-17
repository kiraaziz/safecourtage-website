import { motoLanding } from "@/features/product-landing/configs/moto"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(motoLanding, "/assurance-moto")

export default function AssuranceMotoPage() {
  return <ProductLanding config={motoLanding} />
}
