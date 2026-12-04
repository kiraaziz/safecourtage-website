import { ArrowRight, ChevronDown, Info } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { formatMonthlyPrice, OFFER_IDS, type OfferId } from "@/lib/fake-comparator"
import { COVERAGE_LEVELS, PRODUCTS } from "@/lib/quote/products"
import type { PriceRow } from "../pricing"
import { type LandingConfig, quoteHref } from "../types"

const OFFER_NAMES: Record<OfferId, string> = { essentielle: "Essentielle", equilibre: "Équilibre", integrale: "Intégrale" }

export function Section({
  id,
  title,
  intro,
  children,
  tone = "white",
}: {
  id?: string
  title: string
  intro?: string
  children: ReactNode
  tone?: "white" | "lavender"
}) {
  return (
    <section id={id} className={`scroll-mt-18 sm:scroll-mt-20 ${tone === "lavender" ? "bg-lavender/60" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="max-w-3xl text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {intro && <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-text">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

function InlineCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-cta px-6 font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  )
}

export function PriceTable({ config, rows }: { config: LandingConfig; rows: readonly PriceRow[] }) {
  const { prices } = config
  return (
    <Section id="prix" title={prices.title} intro={prices.intro}>
      <div className="overflow-hidden rounded-2xl ring-1 ring-border">
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="sr-only">Tarifs mensuels indicatifs par formule</caption>
          <thead className="bg-navy text-white">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold sm:px-5">
                {prices.rowHeader}
              </th>
              {OFFER_IDS.map((id) => (
                <th
                  key={id}
                  scope="col"
                  className={`px-3 py-3 text-right font-semibold sm:px-5 ${id === "equilibre" ? "bg-violet" : ""}`}
                >
                  {OFFER_NAMES[id]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-border even:bg-lavender/40">
                <th scope="row" className="px-3 py-3 font-semibold text-navy sm:px-5">
                  {row.label}
                </th>
                {OFFER_IDS.map((id) => (
                  <td
                    key={id}
                    className={`px-3 py-3 text-right whitespace-nowrap tabular-nums sm:px-5 ${id === "equilibre" ? "font-bold text-violet" : "text-navy"}`}
                  >
                    {formatMonthlyPrice(row.prices[id])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs text-slate-text">
        <Info className="mt-0.5 size-3.5 shrink-0 text-violet" aria-hidden />
        {prices.note}
      </p>
      <InlineCta href={quoteHref(config.productType)}>Calculer mon tarif</InlineCta>
    </Section>
  )
}

export function GuaranteesTable({ config }: { config: LandingConfig }) {
  const product = PRODUCTS[config.productType]
  const { guarantees } = config
  const levels = COVERAGE_LEVELS.map((level) => product.levelDisplay[level]).join(" · ")
  return (
    <Section id="garanties" tone="lavender" title={guarantees.title} intro={guarantees.intro}>
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-border">
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="sr-only">Postes de garanties</caption>
          <thead className="bg-navy text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                Garantie
              </th>
              <th scope="col" className="hidden px-5 py-3 font-semibold sm:table-cell">
                Ce qui est couvert
              </th>
              <th scope="col" className="hidden px-5 py-3 text-right font-semibold md:table-cell">
                Niveaux proposés
              </th>
            </tr>
          </thead>
          <tbody>
            {product.coverage.map((category) => {
              const example = guarantees.examples[category.key] ?? category.description
              return (
                <tr key={category.key} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 align-top font-semibold text-navy sm:px-5">
                    {category.label}
                    <span className="mt-0.5 block text-xs font-normal text-slate-text sm:hidden">{example}</span>
                  </th>
                  <td className="hidden px-5 py-3 text-slate-text sm:table-cell">{example}</td>
                  <td className="hidden px-5 py-3 text-right text-sm font-semibold whitespace-nowrap text-success md:table-cell">
                    {levels}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-text">
        Niveaux proposés pour chaque garantie : <span className="font-semibold text-success">{levels}</span>.
        {guarantees.note && ` ${guarantees.note}`}
      </p>
    </Section>
  )
}

export function ProfileCards({ config }: { config: LandingConfig }) {
  const { profiles } = config
  return (
    <Section title={profiles.title} intro={profiles.intro}>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profiles.items.map(({ icon: Icon, title, text, beneficiaries, cta }) => (
          <li key={title} className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-border">
            <span className="flex size-11 items-center justify-center rounded-xl bg-lavender text-violet">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-text">{text}</p>
            <Link
              href={quoteHref(config.productType, beneficiaries)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:underline"
            >
              {cta}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function HowItWorks({ config }: { config: LandingConfig }) {
  return (
    <Section
      tone="lavender"
      title="Comment fonctionne le comparateur Safe Courtage ?"
      intro="Un seul formulaire, quelques questions, et vos formules s'affichent immédiatement. C'est gratuit et sans engagement."
    >
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {config.steps.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="relative rounded-2xl bg-white p-5 ring-1 ring-border">
            <span className="absolute top-4 right-4 text-3xl font-bold text-lavender-strong" aria-hidden>
              {index + 1}
            </span>
            <span className="flex size-11 items-center justify-center rounded-xl bg-violet text-white">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 font-bold text-navy">
              <span className="sr-only">Étape {index + 1} : </span>
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-text">{text}</p>
          </li>
        ))}
      </ol>
      <InlineCta href={quoteHref(config.productType)}>Commencer ma comparaison</InlineCta>
    </Section>
  )
}

export function ContentSection({
  title,
  paragraphs,
  image,
  reverse,
}: {
  title: string
  paragraphs: readonly string[]
  image?: string
  reverse: boolean
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className={`grid grid-cols-1 items-center gap-8 ${image ? "lg:grid-cols-5 lg:gap-14" : ""}`}>
        <div className={image ? `lg:col-span-3 ${reverse ? "lg:order-2" : ""}` : "max-w-3xl"}>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <div className="mt-4 space-y-3">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-slate-text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        {image && (
          <div className={`lg:col-span-2 ${reverse ? "lg:order-1" : ""}`}>
            {/* biome-ignore lint/performance/noImgElement: remote WordPress asset, no remotePatterns configured */}
            <img src={image} alt="" loading="lazy" className="h-64 w-full rounded-3xl object-cover lg:h-96" />
          </div>
        )}
      </div>
    </section>
  )
}

export function Partners({ partners }: { partners: readonly { src: string; alt: string }[] }) {
  return (
    <section className="border-y border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="text-center text-lg font-bold sm:text-xl">Nos assureurs partenaires</h2>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((partner) => (
            <li key={partner.src}>
              {/* biome-ignore lint/performance/noImgElement: remote WordPress asset, no remotePatterns configured */}
              <img
                src={partner.src}
                alt={partner.alt}
                loading="lazy"
                className="h-8 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Faq({ items }: { items: LandingConfig["faq"] }) {
  return (
    <Section id="faq" title="Foire aux questions (FAQ)">
      <div className="divide-y divide-border overflow-hidden rounded-2xl ring-1 ring-border">
        {items.map((item) => (
          <details key={item.q} className="group bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 font-semibold text-navy hover:bg-lavender/50 sm:px-6">
              {item.q}
              <ChevronDown className="size-5 shrink-0 text-violet transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-3 px-4 pb-5 sm:px-6">
              {item.a.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-slate-text sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </Section>
  )
}

export function FinalCta({ config }: { config: LandingConfig }) {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-navy px-6 py-10 sm:px-12 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{config.finalCta.title}</h2>
          <p className="mt-2 text-white/75">{config.finalCta.text}</p>
        </div>
        <Link
          href={quoteHref(config.productType)}
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 font-semibold text-navy transition-colors hover:bg-lavender"
        >
          {config.ctaLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
