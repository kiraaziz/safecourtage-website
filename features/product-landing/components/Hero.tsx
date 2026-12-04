import { CheckCircle2, ChevronDown, ChevronRight, ShieldCheck } from "lucide-react"
import Link from "next/link"
import { PRODUCTS } from "@/lib/quote/products"
import { HERO_PICKER_ID, type LandingConfig } from "../types"

/**
 * LeLynx-style hero: promise + subject picker that opens the funnel with the answer
 * pre-filled. Plain GET form → works without JavaScript.
 */
export function Hero({ config }: { config: LandingConfig }) {
  const { hero, stats } = config
  const subject = PRODUCTS[config.productType].subject

  return (
    <section className="relative bg-linear-to-b from-lavender via-lavender/60 to-white">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28 lg:px-8 lg:pt-32">
        <nav aria-label="Fil d'Ariane" className="mb-6 text-xs text-slate-text sm:text-sm">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-violet hover:underline">
                Accueil
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-3.5" />
            </li>
            <li aria-current="page" className="font-medium text-navy">
              {config.breadcrumb}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {hero.titleStart} <span className="text-violet">{hero.titleAccent}</span>
            </h1>

            <ul className="mt-5 space-y-2.5">
              {hero.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-base text-navy sm:text-lg">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                  {bullet}
                </li>
              ))}
            </ul>

            <form
              id={HERO_PICKER_ID}
              action="/devis"
              method="get"
              className="mt-7 flex flex-col gap-3 rounded-2xl bg-white p-2 shadow-lg shadow-navy/5 ring-1 ring-border sm:flex-row sm:items-center"
            >
              <input type="hidden" name="type" value={config.productType} />
              <div className="relative flex-1">
                <label
                  htmlFor="hero-beneficiaries"
                  className="pointer-events-none absolute top-2 left-4 text-[11px] font-semibold tracking-wide text-slate-text uppercase"
                >
                  {hero.pickerLabel}
                </label>
                <select
                  id="hero-beneficiaries"
                  name="beneficiaries"
                  defaultValue={subject.options[0]?.value}
                  className="h-14 w-full cursor-pointer appearance-none rounded-xl bg-transparent px-4 pt-4 pr-10 text-base font-semibold text-navy outline-none focus-visible:ring-3 focus-visible:ring-violet/30"
                >
                  {subject.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-violet"
                  aria-hidden
                />
              </div>
              <button
                type="submit"
                className="h-14 shrink-0 rounded-xl bg-cta px-7 text-base font-semibold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover focus-visible:ring-3 focus-visible:ring-cta/40 focus-visible:outline-none"
              >
                Comparer gratuitement
              </button>
            </form>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-text sm:text-sm">
              <ShieldCheck className="size-4 shrink-0 text-success" aria-hidden />
              Gratuit, sans engagement · Un conseiller confirme votre tarif
            </p>
          </div>

          {hero.image && (
            <div className="hidden justify-center lg:col-span-5 lg:flex">
              {/* biome-ignore lint/performance/noImgElement: remote WordPress asset, no remotePatterns configured */}
              <img src={hero.image} alt="" className="w-full max-w-sm object-contain" />
            </div>
          )}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-border sm:p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lavender text-violet">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-bold text-navy">{title}</p>
                <p className="text-sm text-slate-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        {hero.footnote && <p className="mt-3 text-[11px] text-slate-text">{hero.footnote}</p>}
      </div>
    </section>
  )
}
