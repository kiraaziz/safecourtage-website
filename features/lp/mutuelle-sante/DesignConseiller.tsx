import { ArrowRight, BedDouble, Check, ChevronRight, Glasses, Phone, Quote, Smile, Stethoscope, X } from "lucide-react"
import Link from "next/link"
import { StickyCta } from "@/features/product-landing/components/StickyCta"
import { HERO_PICKER_ID } from "@/features/product-landing/types"
import { SITE } from "@/lib/site"
import { PROFILES, QUOTE_HREF, STEPS, TESTIMONIALS } from "./content"
import { FaqList } from "./FaqList"
import { HealthIllustration } from "./HealthIllustration"

const HERO_POINTS = [
  { strong: "Vos tarifs", rest: "en 2 minutes" },
  { strong: "Jusqu’à -30 %", rest: "sur votre cotisation" },
  { strong: "Résiliation", rest: "prise en charge" },
] as const

const COVERAGE_ITEMS = [
  { icon: Stethoscope, label: "Soins courants", text: "Médecin, pharmacie" },
  { icon: BedDouble, label: "Hospitalisation", text: "Chambre particulière" },
  { icon: Glasses, label: "Optique", text: "Lunettes, lentilles" },
  { icon: Smile, label: "Dentaire", text: "Soins, prothèses" },
] as const

const COMPARISON = [
  { topic: "Temps", alone: "Un devis par assureur", withUs: "1 demande, plusieurs offres" },
  { topic: "Offres", alone: "1 assureur à la fois", withUs: "Plusieurs assureurs comparés" },
  { topic: "Garanties", alone: "À décrypter seul", withUs: "Expliquées par un conseiller" },
  { topic: "Résiliation", alone: "À votre charge", withUs: "On s’en occupe" },
] as const

/** The page's one call to action, repeated at the end of each section. */
function QuoteButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href={QUOTE_HREF}
      className={`inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-8 text-base font-extrabold text-navy transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#ffa726] ${className}`}
    >
      Devis mutuelle gratuit
      <ArrowRight className="size-5" aria-hidden="true" />
    </Link>
  )
}

/** Design B — advisor-led: reassurance first, a human to talk to, then the comparison. */
export function DesignConseiller() {
  const featured = TESTIMONIALS[1] ?? TESTIMONIALS[0]

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="leaf-r pointer-events-none absolute -top-32 -right-32 size-[28rem] bg-navy-soft" />
        <div aria-hidden="true" className="leaf pointer-events-none absolute -bottom-40 -left-24 size-80 bg-navy-soft/60" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
          <div className="min-w-0">
            <h1 className="text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">
              Mutuelle santé&nbsp;: <span className="text-sun">comparez les meilleurs tarifs</span>
            </h1>
            <ul className="mt-6 space-y-3 text-lg text-[#e9ddfb]">
              {HERO_POINTS.map(({ strong, rest }) => (
                <li key={strong} className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sun">
                    <Check className="size-3.5 text-navy" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="font-bold text-white">{strong}</strong> {rest}
                  </span>
                </li>
              ))}
            </ul>

            <div id={HERO_PICKER_ID} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={QUOTE_HREF}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-8 text-base font-extrabold text-navy transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#ffa726]"
              >
                Devis mutuelle gratuit
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <a
                href={SITE.phone.href}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-white/30 px-7 text-base font-bold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Phone className="size-5" aria-hidden="true" />
                {SITE.phone.display}
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#d9c8f2]">
              {["Gratuit", "Sans engagement", "Plusieurs assureurs comparés"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-sun" strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-[32px] bg-white text-navy shadow-[0_40px_80px_-32px_rgb(0_0_0/0.6)]">
            <div className="relative h-44 sm:h-52">
              <HealthIllustration />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-navy">
                <span className="size-2 rounded-full bg-[#22c55e]" aria-hidden="true" />
                Conseillers disponibles 9h–18h
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-xl font-bold">Votre devis en 2 minutes</p>
              <p className="mt-1 text-sm font-semibold text-violet">Qui souhaitez-vous assurer&nbsp;?</p>
              <ul className="mt-3 divide-y divide-line">
                {PROFILES.map(({ label, icon: Icon, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-lavender focus-visible:bg-lavender focus-visible:outline-none"
                    >
                      <Icon className="size-5 shrink-0 text-violet" aria-hidden="true" />
                      <span className="flex-1 font-semibold">{label}</span>
                      <ChevronRight
                        className="size-5 text-slate-text transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="text-center text-3xl font-extrabold text-navy sm:text-4xl">Pourquoi passer par nous&nbsp;?</h2>
        <div className="mt-10 overflow-hidden rounded-[28px] border border-line">
          <div className="grid grid-cols-2 text-sm font-bold sm:grid-cols-[10rem_1fr_1fr] sm:text-base">
            <span className="hidden bg-page px-5 py-4 sm:block" />
            <span className="bg-page px-4 py-4 text-slate-text sm:px-5">Seul</span>
            <span className="bg-violet px-4 py-4 text-white sm:px-5">Avec Safe Courtage</span>
          </div>
          {COMPARISON.map((row) => (
            <div key={row.topic} className="grid grid-cols-2 border-t border-line text-sm sm:grid-cols-[10rem_1fr_1fr] sm:text-base">
              <span className="col-span-2 bg-page px-4 pt-3 text-xs font-bold tracking-wide text-slate-text uppercase sm:col-span-1 sm:flex sm:items-center sm:px-5 sm:py-4 sm:text-sm sm:normal-case sm:tracking-normal">
                {row.topic}
              </span>
              <span className="flex items-start gap-2 px-4 py-3 text-slate-text sm:px-5 sm:py-4">
                <X className="mt-0.5 size-4 shrink-0 text-[#e05c5c]" strokeWidth={3} aria-hidden="true" />
                {row.alone}
              </span>
              <span className="flex items-start gap-2 bg-lavender px-4 py-3 font-semibold text-navy sm:px-5 sm:py-4">
                <Check className="mt-0.5 size-4 shrink-0 text-violet" strokeWidth={3} aria-hidden="true" />
                {row.withUs}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center max-lg:hidden">
          <QuoteButton />
        </div>
      </section>

      <section className="bg-page py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-center text-3xl font-extrabold text-navy sm:text-4xl">Bien remboursé, partout</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {COVERAGE_ITEMS.map(({ icon: Icon, label, text }) => (
              <li key={label} className="rounded-3xl border border-line bg-white p-5 sm:p-6">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-sun">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-navy sm:text-lg">{label}</h3>
                <p className="mt-1 text-sm text-slate-text">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center max-lg:hidden">
            <QuoteButton />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Simple comme 1, 2, 3</h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sun font-display text-lg font-extrabold text-navy">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mt-1 text-slate-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <QuoteButton className="mt-8 max-lg:hidden" />
          </div>

          {featured && (
            <figure className="relative rounded-[32px] bg-lavender p-8 sm:p-10">
              <Quote className="size-10 text-violet/30" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-xl leading-snug font-bold text-navy sm:text-2xl">
                «&nbsp;{featured.quote}&nbsp;»
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-slate-text">{featured.author}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 sm:px-8 sm:pb-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Vos questions</h2>
          <p className="mt-3 text-slate-text">Un conseiller vous répond, du lundi au vendredi 9h–18h.</p>
          <a
            href={SITE.phone.href}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 font-bold text-navy transition-colors hover:border-violet/40"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-navy text-sun">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            {SITE.phone.display}
          </a>
          <div className="mt-4 max-lg:hidden">
            <QuoteButton />
          </div>
        </div>
        <FaqList />
      </section>

      <section className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Votre mutuelle vous coûte trop cher&nbsp;?</h2>
            <p className="mt-2 text-[#d9c8f2]">Comparez gratuitement en 2 minutes.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={QUOTE_HREF}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-sun px-8 font-extrabold text-navy transition-colors hover:bg-[#ffa726]"
            >
              Devis mutuelle gratuit
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <a
              href={SITE.phone.href}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-white/30 px-7 font-bold text-white transition-colors hover:border-white"
            >
              <Phone className="size-5" aria-hidden="true" />
              Être conseillé
            </a>
          </div>
        </div>
      </section>

      <StickyCta href={QUOTE_HREF} label="Devis gratuit" />
    </>
  )
}
