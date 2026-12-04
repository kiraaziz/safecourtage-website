import { Check, X } from "lucide-react"
import { Logo } from "@/components/global/Logo"

const ALONE = [
  "Un assureur à la fois, des heures de recherche",
  "Le prix catalogue, sans négociation",
  "Résiliation et paperasse à votre charge",
  "Un centre d’appel en cas de sinistre",
] as const

const WITH_US = [
  "9 assureurs comparés en 2 minutes",
  "Un tarif négocié par votre conseiller",
  "Le changement de contrat géré pour vous",
  "Un conseiller dédié, même en cas de sinistre",
] as const

/** Side-by-side "on your own" vs "with Safe Courtage". */
export function WhyBroker() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="max-w-[18ch] text-4xl leading-none font-extrabold sm:text-5xl">Pourquoi passer par nous plutôt qu’en direct&nbsp;?</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[36px] bg-[#f7f5fa] p-8 sm:p-10">
            <h3 className="font-sans text-sm font-bold tracking-wider text-[#6e6680] uppercase">Seul, en direct</h3>
            <ul className="mt-6 space-y-4 text-lg text-slate-text">
              {ALONE.map((item) => (
                <li key={item} className="flex gap-3">
                  <X aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#a49bb3]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-[36px] bg-violet p-8 text-white sm:p-10">
            <div aria-hidden="true" className="leaf pointer-events-none absolute -right-20 -bottom-20 size-64 bg-[#7e44c6]" />
            <h3 className="relative">
              <span className="sr-only">Avec Safe Courtage</span>
              <Logo tone="white" className="h-9" />
            </h3>
            <ul className="relative mt-6 space-y-4 text-lg">
              {WITH_US.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-sun" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="relative mt-8 font-display text-3xl font-extrabold tracking-tight">Et ça vous coûte 0&nbsp;€.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
