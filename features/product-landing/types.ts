import type { LucideIcon } from "lucide-react"
import { ClipboardList, Scale, ShieldCheck, UsersRound } from "lucide-react"
import type { InsuranceType } from "@/lib/quote/products"

/**
 * Everything a LeLynx-style product landing page needs. One config per product;
 * the components and the price grid are shared.
 */

export type IconText = { icon: LucideIcon; title: string; text: string }

/** One row of the indicative price table: overrides of the reference profile. */
export type PriceRowSpec = { label: string; beneficiaries?: string; regimeSocial?: string; age?: number }

export type LandingConfig = {
  productType: InsuranceType
  breadcrumb: string
  meta: { title: string; description: string }
  hero: {
    titleStart: string
    titleAccent: string
    bullets: readonly string[]
    footnote?: string
    image?: string
    /** Label of the subject picker, e.g. "Je souhaite assurer". */
    pickerLabel: string
  }
  stats: readonly [IconText, IconText, IconText]
  prices: {
    title: string
    intro: string
    rowHeader: string
    /** Reference profile; each row overrides part of it. */
    reference: { beneficiaries: string; regimeSocial: string; age: number }
    rows: readonly PriceRowSpec[]
    note: string
  }
  guarantees: { title: string; intro: string; examples: Record<string, string>; note?: string }
  profiles: {
    title: string
    intro: string
    items: readonly (IconText & { beneficiaries: string; cta: string })[]
  }
  steps: readonly [IconText, IconText, IconText, IconText]
  sections: readonly { title: string; paragraphs: readonly string[]; image?: string }[]
  faq: readonly { q: string; a: readonly string[] }[]
  finalCta: { title: string; text: string }
  /** Label of the main quote buttons, e.g. "Comparer les mutuelles". */
  ctaLabel: string
  /**
   * Products with their own quick simulator (PER, borrower insurance): the page shows that
   * simulator's figures, a worked example in the hero and an example table, instead of the
   * comparator's price card and price grid.
   */
  showcase?: SimulatorShowcase
  /** Where every quote button leads when the product has its own form (e.g. the PER simulator), instead of /devis. */
  quoteUrl?: string
}

/** The 4 "how it works" steps; only the first two depend on the product. */
export function makeSteps(subject: string, details: string): LandingConfig["steps"] {
  return [
    { icon: UsersRound, title: "Dites-nous quoi assurer", text: subject },
    { icon: ClipboardList, title: "Précisez votre profil", text: details },
    { icon: Scale, title: "Comparez 3 formules", text: "Essentielle, Équilibre ou Intégrale : prix et garanties côte à côte." },
    { icon: ShieldCheck, title: "Un conseiller finalise", text: "Il confirme votre tarif et s'occupe des démarches de résiliation." },
  ]
}

export const quoteHref = (type: InsuranceType, beneficiaries?: string) =>
  beneficiaries ? `/devis?type=${type}&beneficiaries=${encodeURIComponent(beneficiaries)}` : `/devis?type=${type}`

/** Target of a landing page's quote buttons: its own form if it has one, else the comparator for its product. */
export const landingHref = (config: LandingConfig, beneficiaries?: string) =>
  config.quoteUrl ?? quoteHref(config.productType, beneficiaries)

/** Anchor of the hero picker; the mobile sticky CTA appears once it leaves the viewport. */
export const HERO_PICKER_ID = "hero-picker"

/** Figures of a product page, computed by the product's own simulator. */
export type SimulatorShowcase = {
  /** "levels": the coverage levels of the product (insurance); "advantages": its advantages as cards (savings). */
  coverage: "levels" | "advantages"
  /** Line of the advisor card in the hero, e.g. "Un conseiller affine votre simulation". */
  advisorLine: string
  heroCard: {
    /** e.g. "Exemple · 40 ans, 200 € / mois" */
    caption: string
    label: string
    value: string
    rows: readonly { label: string; value: string }[]
  }
  table: {
    /** Index of the column set off in violet, the headline figure. */
    highlight: number
    columns: readonly string[]
    rows: readonly { label: string; values: readonly string[] }[]
  }
}
