import { Check, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { CtaLink } from "@/components/global/CtaLink"
import { RatingBadge } from "@/components/marketing/RatingBadge"
import { formatMonthlyPrice } from "@/lib/fake-comparator"
import { type InsuranceType, PRODUCTS } from "@/lib/quote/products"
import { SITE } from "@/lib/site"
import { HERO_PICKER_ID, type LandingConfig, landingHref, type SavingsShowcase } from "../types"

type Photo = { src: string; alt: string; width: number; height: number; position: string }

const COUPLE: Photo = { src: "/images/1.png", alt: "Couple de retraités souriants", width: 612, height: 408, position: "45% 20%" }
const SIGNING: Photo = { src: "/images/4.jpg", alt: "Signature d’un contrat d’assurance", width: 6240, height: 4160, position: "50% 50%" }
const TEAM: Photo = { src: "/images/2.jpg", alt: "Conseillers Safe Courtage en réunion", width: 5304, height: 7952, position: "40% 40%" }

const HERO_PHOTO: Record<InsuranceType, Photo> = {
  sante: COUPLE,
  emprunteur: SIGNING,
  habitation: SIGNING,
  auto: TEAM,
  rcpro: TEAM,
  moto: TEAM,
  prevoyance: SIGNING,
  animaux: COUPLE,
}

/**
 * Product hero: promise, CTA and a product visual built from the real simulated price.
 */
export function Hero({ config, fromPrice }: { config: LandingConfig; fromPrice: number | null }) {
  const { hero } = config
  const product = PRODUCTS[config.productType]
  const photo = HERO_PHOTO[config.productType]

  return (
    <section aria-labelledby="landing-title" className="wash -mt-18 overflow-hidden sm:-mt-20">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-10 lg:pb-28">
        <nav aria-label="Fil d’Ariane" className="mb-6 text-sm text-slate-text">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-violet hover:underline">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="font-semibold text-navy">
              {config.breadcrumb}
            </li>
          </ol>
        </nav>

        <div className="flex flex-col gap-14 lg:flex-row lg:items-center lg:gap-12">
          <div className="min-w-0 lg:flex-[1.1]">
            <RatingBadge />
            <h1 id="landing-title" className="mt-6 text-5xl leading-[0.98] font-extrabold sm:text-6xl lg:text-7xl">
              {/* French typography: keep "santé :" together so the colon never starts a line */}
              {hero.titleStart.replace(/ ([:;?!])/g, " $1")} <span className="highlight">{hero.titleAccent}</span>
            </h1>
            <ul className="mt-6 space-y-2.5">
              {hero.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-lg text-slate-text">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-violet">
                    <Check aria-hidden="true" className="size-3 text-white" strokeWidth={3.5} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div id={HERO_PICKER_ID} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CtaLink href={landingHref(config)} size="lg">
                {config.ctaLabel}
              </CtaLink>
              <p className="text-sm leading-snug text-slate-text">
                Gratuit, sans engagement
                <br />
                {config.savings ? "Résultat immédiat" : "Vos tarifs en 2 minutes"}
              </p>
            </div>
          </div>

          {/* Product visual: leaf-cropped photo + live price card + advisor card */}
          <div aria-hidden="true" className="relative hidden h-[36rem] min-w-0 sm:block lg:flex-1">
            <div className="leaf absolute top-0 right-0 h-[33rem] w-[min(29rem,85%)] overflow-hidden bg-lavender-strong">
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                priority
                sizes="(min-width: 1024px) 464px, 80vw"
                className="size-full object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>

            {config.savings ? (
              <SavingsCard card={config.savings.heroCard} />
            ) : (
            <div className="absolute top-14 left-0 w-72 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-24px_rgb(42_16_82/0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-violet">Formule Équilibre</span>
                <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-mint-foreground">Recommandée</span>
              </div>
              {fromPrice !== null && (
                <p className="mt-2.5 text-navy">
                  <span className="text-sm text-slate-text">dès </span>
                  <span className="font-display text-4xl font-extrabold tracking-tight">{formatMonthlyPrice(fromPrice)}</span>
                  <span className="text-sm text-slate-text">/mois</span>
                </p>
              )}
              <div className="mt-3.5 grid gap-2 text-[13px]">
                {product.coverage.slice(0, 3).map((category, index) => (
                  <div key={category.key} className="grid grid-cols-[6.5rem_1fr] items-center gap-2.5">
                    <span className="truncate text-slate-text">{category.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-lavender-strong">
                      <span
                        className="block h-full rounded-full bg-linear-to-r from-[#8b5cf6] to-violet"
                        style={{ width: `${[85, 70, 100][index] ?? 80}%` }}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>
            )}

            <div className="absolute right-6 bottom-0 flex w-72 items-center gap-3.5 rounded-3xl bg-navy p-4 text-white shadow-[0_30px_60px_-24px_rgb(42_16_82/0.55)]">
              <Image
                src="/images/2.jpg"
                alt=""
                width={96}
                height={96}
                className="size-12 rounded-full border-2 border-sun object-cover object-[38%_30%]"
              />
              <span className="text-sm leading-snug">
                <strong>{config.savings ? "Un conseiller affine votre simulation" : "Un conseiller confirme votre tarif"}</strong>
                <br />
                <span className="text-[#d9c8f2]">{SITE.hours.replace("du ", "Du ")}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Hero card of a savings product: a worked example from its simulator. */
function SavingsCard({ card }: { card: SavingsShowcase["heroCard"] }) {
  return (
    <div className="absolute top-14 left-0 w-72 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-24px_rgb(42_16_82/0.35)]">
      <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-mint-foreground">{card.caption}</span>
      <p className="mt-3 text-[13px] font-bold text-violet">{card.label}</p>
      <p className="font-display text-4xl font-extrabold tracking-tight text-navy">{card.value}</p>
      <dl className="mt-3.5 grid gap-2 border-t border-line pt-3 text-[13px]">
        {card.rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-3">
            <dt className="text-slate-text">{row.label}</dt>
            <dd className="m-0 font-bold text-navy tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
