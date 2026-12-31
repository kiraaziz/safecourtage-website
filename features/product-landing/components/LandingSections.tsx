import { ArrowRight, Check, Info, Plus } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { CtaLink } from "@/components/global/CtaLink"
import { formatMonthlyPrice, OFFER_IDS, type OfferId } from "@/lib/fake-comparator"
import type { PriceRow } from "../pricing"
import { type LandingConfig, landingHref, type SimulatorShowcase } from "../types"

const OFFER_NAMES: Record<OfferId, string> = { essentielle: "Essentielle", equilibre: "Équilibre", integrale: "Intégrale" }

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <>
      <h2 className="max-w-[22ch] text-4xl leading-[1.02] font-extrabold sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-text">{intro}</p>}
    </>
  )
}

function Shell({ id, tone, children }: { id?: string; tone?: "page"; children: ReactNode }) {
  return (
    <section id={id} className={tone === "page" ? "bg-page" : undefined}>
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">{children}</div>
    </section>
  )
}

/** Indicative monthly prices from the same simulator as the funnel. */
export function PriceTable({ config, rows }: { config: LandingConfig; rows: readonly PriceRow[] }) {
  const { prices } = config
  return (
    <Shell id="prix" tone="page">
      <SectionHeading title={prices.title} intro={prices.intro} />
      <div className="mt-10 overflow-x-auto rounded-[28px] bg-white ring-1 ring-line">
        <table className="w-full min-w-[34rem] text-left">
          <caption className="sr-only">Tarifs mensuels indicatifs par formule</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-5 py-5 text-sm font-bold text-slate-text sm:px-7">
                {prices.rowHeader}
              </th>
              {OFFER_IDS.map((id) => (
                <th
                  key={id}
                  scope="col"
                  className={`px-5 py-5 text-right font-display text-lg font-extrabold sm:px-7 ${id === "equilibre" ? "bg-violet text-white" : "text-navy"}`}
                >
                  {OFFER_NAMES[id]}
                  {id === "equilibre" && <span className="block font-sans text-xs font-semibold text-[#e9ddfb]">la plus choisie</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-4 font-bold text-navy sm:px-7">
                  {row.label}
                </th>
                {OFFER_IDS.map((id) => (
                  <td
                    key={id}
                    className={`px-5 py-4 text-right whitespace-nowrap tabular-nums sm:px-7 ${id === "equilibre" ? "bg-lavender font-bold text-violet" : "text-navy"}`}
                  >
                    {formatMonthlyPrice(row.prices[id])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm text-slate-text">
        <Info className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden="true" />
        {prices.note}
      </p>
      <CtaLink href={landingHref(config)} className="mt-8">
        Calculer mon tarif exact
      </CtaLink>
    </Shell>
  )
}

/** Worked examples from the product's own simulator (in place of the comparator price grid). */
export function ShowcaseTable({ config, table }: { config: LandingConfig; table: SimulatorShowcase["table"] }) {
  const { prices } = config
  return (
    <Shell id="exemples" tone="page">
      <SectionHeading title={prices.title} intro={prices.intro} />
      <div className="mt-10 overflow-x-auto rounded-[28px] bg-white ring-1 ring-line">
        <table className="w-full min-w-[40rem] text-left">
          <caption className="sr-only">Exemples de simulation</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="px-5 py-5 text-sm font-bold text-slate-text sm:px-7">
                {prices.rowHeader}
              </th>
              {table.columns.map((column, index) => (
                <th
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed columns; two may share a name
                  key={index}
                  scope="col"
                  className={`px-5 py-5 text-right font-display text-lg font-extrabold sm:px-7 ${index === table.highlight ? "bg-violet text-white" : "text-navy"}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-4 font-bold text-navy sm:px-7">
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed columns, in the order of the header
                    key={index}
                    className={`px-5 py-4 text-right whitespace-nowrap tabular-nums sm:px-7 ${index === table.highlight ? "bg-lavender font-bold text-violet" : "text-navy"}`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm text-slate-text">
        <Info className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden="true" />
        {prices.note}
      </p>
      <CtaLink href={landingHref(config)} className="mt-8">
        {config.ctaLabel}
      </CtaLink>
    </Shell>
  )
}

/** Advantages of a savings product (in place of the coverage levels). */
export function SavingsAdvantages({ config }: { config: LandingConfig }) {
  const { guarantees } = config
  return (
    <Shell id="avantages">
      <SectionHeading title={guarantees.title} intro={guarantees.intro} />
      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Object.values(guarantees.examples).map((item) => {
          const [title, ...rest] = item.split(" : ")
          const body = rest.join(" : ")
          return (
            <li key={item} className="flex gap-4 rounded-[28px] border-[1.5px] border-line bg-white p-6">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender">
                <Check aria-hidden="true" className="size-4 text-violet" strokeWidth={3} />
              </span>
              <p className="leading-relaxed text-slate-text">
                {rest.length > 0 ? (
                  <>
                    <strong className="block text-lg text-navy">{title}</strong>
                    {body.charAt(0).toUpperCase() + body.slice(1)}
                  </>
                ) : (
                  item
                )}
              </p>
            </li>
          )
        })}
      </ul>
    </Shell>
  )
}

const PROFILE_TINTS = ["bg-lavender", "bg-sun-soft", "bg-mint", "bg-blush"] as const

export function ProfileCards({ config }: { config: LandingConfig }) {
  const { profiles } = config
  return (
    <Shell>
      <SectionHeading title={profiles.title} intro={profiles.intro} />
      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profiles.items.map(({ icon: Icon, title, text, beneficiaries, cta }, index) => (
          <li key={title}>
            <Link
              href={landingHref(config, beneficiaries)}
              className="group flex h-full flex-col rounded-[28px] border-[1.5px] border-line bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#c9b0ee] hover:shadow-[0_20px_40px_-24px_rgb(42_16_82/0.45)] motion-reduce:transform-none"
            >
              <span className={`leaf flex size-14 items-center justify-center ${PROFILE_TINTS[index % PROFILE_TINTS.length]}`}>
                <Icon className="size-6 text-violet" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-navy">{title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-slate-text">{text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-bold text-violet">
                {cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  )
}

/** Long-form SEO copy, set as readable editorial columns rather than image/text blocks. */
export function ContentSections({ sections }: { sections: LandingConfig["sections"] }) {
  if (sections.length === 0) return null
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-16 gap-y-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:px-10">
        {sections.map((section) => (
          <article key={section.title}>
            <h2 className="text-2xl leading-tight font-extrabold sm:text-3xl">{section.title}</h2>
            <div className="mt-4 space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-slate-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Partners({ partners }: { partners: readonly { src: string; alt: string }[] }) {
  return (
    <section aria-labelledby="partners-title" className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-10">
        <h2 id="partners-title" className="shrink-0 font-sans text-xs font-bold tracking-widest text-[#6e6680] uppercase">
          Nos assureurs partenaires
        </h2>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
          {partners.map((partner) => (
            <li key={partner.src}>
              {/* biome-ignore lint/performance/noImgElement: remote WordPress asset, no remotePatterns configured */}
              <img
                src={partner.src}
                alt={partner.alt}
                width={120}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain opacity-60 grayscale transition-[opacity,filter] hover:opacity-100 hover:grayscale-0 sm:h-9"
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
    <section id="faq">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:flex-row lg:gap-20 lg:px-10">
        <h2 className="text-4xl leading-[1.02] font-extrabold sm:text-5xl lg:w-80 lg:shrink-0">Questions fréquentes</h2>
        <div className="min-w-0 flex-1">
          {items.map((item, index) => (
            <details key={item.q} open={index === 0} className="group border-b border-line py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold text-navy sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-violet transition-[transform,background-color,color] group-open:rotate-45 group-open:bg-violet group-open:text-white"
                >
                  <Plus className="size-4" strokeWidth={3} />
                </span>
              </summary>
              <div className="mt-4 max-w-[62ch] space-y-3">
                {item.a.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed text-slate-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
