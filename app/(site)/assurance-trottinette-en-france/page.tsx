import { CheckCircle2 } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const COVERAGE = [
  "Responsabilité civile obligatoire (depuis la loi LOM)",
  "Vol et tentative de vol",
  "Dommages accidentels à l'engin",
  "Protection du conducteur",
  "Assistance en cas de panne",
  "Couverture en France et en Europe",
  "Valable pour trottinettes électriques personnelles",
]

export const metadata = pageMetadata("/assurance-trottinette-en-france", {
  title: "Assurance Trottinette Électrique en France",
  description: "Assurance trottinette électrique obligatoire et complémentaire. Vol, dommages, responsabilité civile. Obtenez votre devis en ligne.",
})

export default function AssuranceTrottinettePage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Mobilité urbaine
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
              Assurance trottinette électrique
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-xl">
              Depuis la loi LOM, les trottinettes électriques personnelles doivent être assurées en responsabilité civile. Protégez-vous et vos tiers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/devis?type=moto" arrow>
                Mon devis en 2 min
              </CtaLink>
              <a
                href="tel:0189711876"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/30 bg-background px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                01 89 71 18 76
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Ce qui est couvert</h2>
            <ul className="space-y-3">
              {COVERAGE.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-200">
              <p className="text-sm font-semibold text-amber-800 mb-1">Important — Obligation légale</p>
              <p className="text-sm text-amber-700 leading-relaxed">
                Depuis le 1er août 2021 (loi LOM), toute trottinette électrique personnelle doit être couverte par une assurance en responsabilité civile. Circuler sans assurance est passible d'une amende de 1 500 €.
              </p>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden h-72 sm:h-80 bg-primary/10">
            <img src="/images/4.jpg" alt="Assurance trottinette" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-primary/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Assurez votre trottinette maintenant</h2>
          <p className="mt-3 text-foreground/70 max-w-lg mx-auto">
            Devis gratuit en 2 minutes. Couverture rapide et sans engagement long terme.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis?type=moto" arrow>
              Démarrer mon devis
            </CtaLink>
          </div>
        </div>
      </section>
    </div>
  )
}
