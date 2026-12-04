import { type OfferId, simulateOffers } from "@/lib/fake-comparator"
import { type CoverageLevel, PRODUCTS } from "@/lib/quote/products"
import type { LandingConfig } from "./types"

/**
 * Indicative price grid for a landing page, computed with the same simulator as the
 * funnel so the figures shown here match what the visitor gets on the results page.
 */

/** A postal code with no regional surcharge in the simulator. */
const REFERENCE_POSTAL_CODE = "44000"

export type PriceRow = { label: string; prices: Record<OfferId, number> }

export function priceGrid(config: LandingConfig, referenceYear: number): PriceRow[] {
  const product = PRODUCTS[config.productType]
  const coverageNeeds: Record<string, CoverageLevel> = Object.fromEntries(
    product.coverage.map((category) => [category.key, "moyen" as const]),
  )
  const { reference } = config.prices

  return config.prices.rows.map((row) => {
    const offers = simulateOffers({
      insuranceType: config.productType,
      beneficiaries: row.beneficiaries ?? reference.beneficiaries,
      regimeSocial: row.regimeSocial ?? reference.regimeSocial,
      birthYear: referenceYear - (row.age ?? reference.age),
      postalCode: REFERENCE_POSTAL_CODE,
      coverageNeeds,
      referenceYear,
    })
    const prices = Object.fromEntries(offers.map((offer) => [offer.id, offer.monthlyPrice])) as Record<OfferId, number>
    return { label: row.label, prices }
  })
}
