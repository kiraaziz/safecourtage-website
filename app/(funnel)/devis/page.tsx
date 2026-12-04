import type { Metadata } from "next"
import { QuoteFunnel } from "@/features/quote-funnel/QuoteFunnel"
import { isInsuranceType, PRODUCTS } from "@/lib/quote/products"

export const metadata: Metadata = {
  title: "Devis assurance gratuit – Comparateur | Safe Courtage",
  description:
    "Comparez en 2 minutes nos formules santé, auto, habitation et RC Pro. Estimation indicative immédiate, confirmée par un conseiller Safe Courtage.",
}

export default async function DevisPage({ searchParams }: PageProps<"/devis">) {
  const { type, beneficiaries } = await searchParams
  // Answers carried by the entry link (product page, "Je souhaite assurer" picker) skip their question.
  const presetType = isInsuranceType(type) ? type : undefined
  const insuranceType = presetType ?? "sante"
  const presetSubject =
    presetType && PRODUCTS[presetType].subject.options.some((option) => option.value === beneficiaries)
      ? String(beneficiaries)
      : undefined

  return (
    <>
      <h1 className="sr-only">Devis assurance gratuit – comparateur Safe Courtage</h1>
      <QuoteFunnel
        preset={{ insuranceType, askProduct: presetType === undefined, beneficiaries: presetSubject }}
      />
    </>
  )
}
