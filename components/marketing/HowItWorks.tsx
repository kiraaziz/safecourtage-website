import Image from "next/image"
import { CtaLink } from "@/components/global/CtaLink"

/**
 * Three steps, each illustrated with a small piece of the real product UI rather than an
 * icon: the question, the comparison, the advisor.
 */
export function HowItWorks({ href, ctaLabel = "Commencer ma comparaison" }: { href: string; ctaLabel?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div aria-hidden="true" className="leaf-r pointer-events-none absolute -top-28 -right-28 size-[26rem] bg-navy-soft" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-[16ch] text-4xl leading-[1.02] font-extrabold text-white sm:text-5xl">
          Le comparateur fait le tri. Le conseiller fait la différence.
        </h2>

        <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          <li className="flex flex-col gap-5 rounded-[28px] bg-navy-soft p-7">
            <span className="font-display text-lg font-extrabold text-sun">01 · 2 minutes</span>
            <div aria-hidden="true" className="grid gap-2 rounded-2xl bg-white p-4 text-navy">
              <span className="text-xs font-bold text-violet">Question 2/4</span>
              <span className="font-bold">Vos lunettes, c’est…</span>
              <span className="flex flex-wrap gap-1.5 text-[13px]">
                <span className="rounded-full border-[1.5px] border-violet bg-lavender px-3 py-1 font-semibold">Progressifs</span>
                <span className="rounded-full border-[1.5px] border-line px-3 py-1">Simples</span>
                <span className="rounded-full border-[1.5px] border-line px-3 py-1">Aucune</span>
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Vous répondez</h3>
              <p className="mt-1.5 leading-relaxed text-[#d9c8f2]">Des questions simples, sans jargon d’assureur.</p>
            </div>
          </li>

          <li className="flex flex-col gap-5 rounded-[28px] bg-navy-soft p-7">
            <span className="font-display text-lg font-extrabold text-sun">02 · immédiat</span>
            <div aria-hidden="true" className="grid gap-2 rounded-2xl bg-white p-4 text-sm text-navy">
              <div className="flex items-center justify-between">
                <strong>Formule Équilibre</strong>
                <span className="rounded-full bg-mint px-2 py-0.5 text-xs font-bold text-mint-foreground">Recommandée</span>
              </div>
              <div className="flex justify-between text-slate-text"><span>Formule Essentielle</span><span>moins chère</span></div>
              <div className="flex justify-between text-slate-text"><span>Formule Intégrale</span><span>plus couvrante</span></div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Vous comparez</h3>
              <p className="mt-1.5 leading-relaxed text-[#d9c8f2]">Trois formules adaptées, prix et garanties côte à côte.</p>
            </div>
          </li>

          <li className="flex flex-col gap-5 rounded-[28px] bg-sun p-7 text-navy">
            <span className="font-display text-lg font-extrabold">03 · votre conseiller</span>
            <div aria-hidden="true" className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <Image
                src="/images/2.jpg"
                alt=""
                width={88}
                height={88}
                className="size-11 rounded-full object-cover object-[38%_30%]"
              />
              <span className="text-sm leading-snug">
                <strong>Votre tarif est confirmé.</strong>
                <br />
                On s’occupe de la résiliation.
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold">On finalise pour vous</h3>
              <p className="mt-1.5 leading-relaxed">Un conseiller vérifie, négocie et gère le changement de contrat.</p>
            </div>
          </li>
        </ol>

        <CtaLink href={href} tone="sun" className="mt-12">
          {ctaLabel}
        </CtaLink>
      </div>
    </section>
  )
}
