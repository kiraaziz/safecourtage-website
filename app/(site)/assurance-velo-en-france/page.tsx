import { CheckCircle2 } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const COVERAGE = [
  "Vol simple ou avec effraction",
  "Dommages accidentels (chute, collision)",
  "Responsabilité civile envers les tiers",
  "Assistance en cas de panne ou crevaison",
  "Accessoires et équipements couverts",
  "Couverture en France et en Europe",
  "Valable pour vélos classiques et VAE (vélos à assistance électrique)",
]

const FAQ = [
  {
    q: "Mon assurance habitation couvre-t-elle mon vélo ?",
    a: "Certaines assurances habitation incluent une garantie vol pour les vélos, mais souvent limitée. Une assurance dédiée offre une couverture plus complète, notamment pour les dommages accidentels.",
  },
  {
    q: "Un VAE (vélo électrique) est-il différent à assurer ?",
    a: "Un VAE peut être assuré comme un vélo classique si sa puissance est inférieure à 250W. Au-delà, il est assimilé à un cyclomoteur et nécessite une assurance spécifique.",
  },
  {
    q: "Le vélo est-il couvert si je le laisse dehors ?",
    a: "La couverture vol dépend des conditions de votre contrat. En général, le vélo doit être attaché à un point fixe avec un antivol agréé pour être indemnisé en cas de vol.",
  },
]

export const metadata = pageMetadata("/assurance-velo-en-france", {
  title: "Assurance Vélo en France",
  description: "Assurance vélo et VAE : vol, dommages accidentels, responsabilité civile. Protégez votre vélo en France et en Europe.",
})

export default function AssuranceVeloPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Mobilité douce
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
              Assurance vélo en France
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-xl">
              Protégez votre vélo ou VAE contre le vol, les accidents et les dommages. Une assurance adaptée aux cyclistes, en France et en Europe.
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
          </div>
          <div className="rounded-3xl overflow-hidden h-72 sm:h-80 bg-primary/10">
            <img src="/images/5.jpg" alt="Assurance vélo" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-primary/5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy mb-8 text-center">Questions fréquentes</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group rounded-2xl bg-background border border-primary/10 px-6 py-5">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                  {q}
                </summary>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-primary/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Protégez votre vélo dès aujourd'hui</h2>
          <p className="mt-3 text-foreground/70 max-w-lg mx-auto">
            Devis gratuit en 2 minutes. Couverture immédiate possible.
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
