import type { Metadata } from "next"
import { shared } from "@/lib/data/shared"
import { Hero } from "./components/Hero"
import {
  ContentSection,
  Faq,
  FinalCta,
  GuaranteesTable,
  HowItWorks,
  Partners,
  PriceTable,
  ProfileCards,
} from "./components/LandingSections"
import { StickyCta } from "./components/StickyCta"
import { priceGrid } from "./pricing"
import { type LandingConfig, quoteHref } from "./types"

export function landingMetadata(config: LandingConfig): Metadata {
  return { title: config.meta.title, description: config.meta.description }
}

/** Full LeLynx-style product page, rendered on the server from a `LandingConfig`. */
export function ProductLanding({ config }: { config: LandingConfig }) {
  const referenceYear = new Date().getFullYear()
  const rows = priceGrid(config, referenceYear)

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
    <div className="-mt-18 sm:-mt-20">
      <Hero config={config} />
      <PriceTable config={config} rows={rows} />
      <GuaranteesTable config={config} />
      <ProfileCards config={config} />
      <HowItWorks config={config} />
      {config.sections.map((section, index) => (
        <ContentSection
          key={section.title}
          title={section.title}
          paragraphs={section.paragraphs}
          image={section.image}
          reverse={index % 2 === 1}
        />
      ))}
      <Partners partners={shared.partners} />
      {config.faq.length > 0 && <Faq items={config.faq} />}
      <FinalCta config={config} />
      <StickyCta href={quoteHref(config.productType)} label={config.ctaLabel} />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own content, `<` escaped */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
    </div>
  )
}
