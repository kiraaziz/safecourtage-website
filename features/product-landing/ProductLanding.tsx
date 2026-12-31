import type { Metadata } from "next"
import { AdvisorSection } from "@/components/marketing/AdvisorSection"
import { FinalCta } from "@/components/marketing/FinalCta"
import { HowItWorks } from "@/components/marketing/HowItWorks"
import { ProofBand } from "@/components/marketing/ProofBand"
import { Testimonials } from "@/components/marketing/Testimonials"
import { shared } from "@/lib/data/shared"
import { pageMetadata } from "@/lib/seo"
import { CoverageExplorer } from "./components/CoverageExplorer"
import { Hero } from "./components/Hero"
import {
  ContentSections,
  Faq,
  Partners,
  PriceTable,
  ProfileCards,
  SavingsAdvantages,
  ShowcaseTable,
} from "./components/LandingSections"
import { StickyCta } from "./components/StickyCta"
import { priceGrid } from "./pricing"
import { type LandingConfig, landingHref } from "./types"

/** `path` is the page's own route, used as its canonical URL. */
export function landingMetadata(config: LandingConfig, path: string): Metadata {
  return pageMetadata(path, config.meta)
}

/** Product landing page ("Feuille" design), rendered on the server from a `LandingConfig`. */
export function ProductLanding({ config }: { config: LandingConfig }) {
  const referenceYear = new Date().getFullYear()
  // A product with its own simulator shows that simulator's figures, not the comparator's.
  const { showcase } = config
  const rows = showcase ? [] : priceGrid(config, referenceYear)
  const equilibrePrices = rows.map((row) => row.prices.equilibre)
  const fromPrice = equilibrePrices.length > 0 ? Math.min(...equilibrePrices) : null
  const href = landingHref(config)

  // Structured data for Google's FAQ rich results; `<` escaped so content can't close the script tag.
  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
    })),
  }).replace(/</g, "\\u003c")

  return (
    <>
      <Hero config={config} fromPrice={fromPrice} />
      <ProofBand items={config.stats.map((stat) => ({ value: stat.title, label: stat.text }))} />
      {config.hero.footnote && (
        <p className="mx-auto max-w-7xl px-5 pt-4 text-xs text-slate-text sm:px-8 lg:px-10">{config.hero.footnote}</p>
      )}
      {showcase?.coverage === "advantages" ? (
        <SavingsAdvantages config={config} />
      ) : (
        <CoverageExplorer
          productType={config.productType}
          href={href}
          title={config.guarantees.title}
          intro={config.guarantees.intro}
          examples={config.guarantees.examples}
          note={config.guarantees.note}
        />
      )}
      {showcase ? <ShowcaseTable config={config} table={showcase.table} /> : <PriceTable config={config} rows={rows} />}
      <HowItWorks href={href} />
      <ProfileCards config={config} />
      <AdvisorSection
        title="De vraies personnes, joignables pour de vrai."
        text="Pas de robot : une équipe de courtiers qui connaît votre dossier, négocie votre tarif et vous accompagne après la souscription."
        href={href}
        ctaLabel={config.ctaLabel}
        image={{ src: "/images/2.jpg", alt: "L’équipe de conseillers Safe Courtage en réunion", width: 5304, height: 7952, position: "40% 40%" }}
      />
      <Testimonials />
      <Partners partners={shared.partners} />
      <ContentSections sections={config.sections} />
      {config.faq.length > 0 && <Faq items={config.faq} />}
      <FinalCta title={config.finalCta.title} text={config.finalCta.text} href={href} ctaLabel={config.ctaLabel} />
      <StickyCta href={href} label={config.ctaLabel} />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, `<` escaped */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </>
  )
}
