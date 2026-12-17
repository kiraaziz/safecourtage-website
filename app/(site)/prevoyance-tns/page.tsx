import { prevoyanceTnsLanding } from "@/features/product-landing/configs/prevoyanceTns"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(prevoyanceTnsLanding, "/prevoyance-tns")

export default function PrevoyanceTnsPage() {
  return <ProductLanding config={prevoyanceTnsLanding} />
}
