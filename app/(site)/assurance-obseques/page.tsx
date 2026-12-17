import { obsequesLanding } from "@/features/product-landing/configs/obseques"
import { landingMetadata, ProductLanding } from "@/features/product-landing/ProductLanding"

export const metadata = landingMetadata(obsequesLanding, "/assurance-obseques")

export default function AssuranceObsequesPage() {
  return <ProductLanding config={obsequesLanding} />
}
