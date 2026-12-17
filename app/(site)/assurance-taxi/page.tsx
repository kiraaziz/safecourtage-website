import { CheckCircle2 } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const COVERAGE = [
  "Responsabilité civile professionnelle obligatoire",
  "Couverture en service et hors service",
  "Protection des passagers transportés",
  "Dommages tous accidents ou au tiers",
  "Vol, incendie et vandalisme",
  "Assistance et véhicule de remplacement professionnel",
  "Garantie marchandises transportées",
  "Défense pénale et recours",
]

const FAQ = [
  {
    q: "Quelle est la spécificité de l'assurance taxi ?",
    a: "L'assurance taxi est une assurance professionnelle qui couvre les risques liés à l'activité de transport public de personnes avec compteur. Elle diffère d'une assurance auto classique qui ne couvre pas les accidents lors de courses.",
  },
  {
    q: "Comment est calculée la prime d'une assurance taxi ?",
    a: "Elle dépend de plusieurs critères : ancienneté du permis, historique de sinistres, type de véhicule, zone géographique d'exercice et nombre d'années d'activité de taxi.",
  },
  {
    q: "Dois-je avoir une licence taxi pour souscrire ?",
    a: "Oui, la détention d'une autorisation de stationnement (ADS) ou licence taxi est généralement requise pour souscrire à une assurance professionnelle taxi.",
  },
]

export const metadata = pageMetadata("/assurance-taxi", {
  title: "Assurance Taxi",
  description: "Assurance taxi professionnelle complète : RC professionnelle, dommages, protection des passagers. Devis personnalisé pour chauffeurs de taxi.",
})

export default function AssuranceTaxiPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Transport professionnel
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
              Assurance taxi
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-xl">
              Une couverture professionnelle complète pour les chauffeurs de taxi. Protégez votre activité, votre véhicule et vos passagers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/devis?type=rcpro" arrow>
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
            <img src="/images/5.jpg" alt="Assurance taxi" className="w-full h-full object-cover" />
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
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Devis assurance taxi en 2 minutes</h2>
          <p className="mt-3 text-foreground/70 max-w-lg mx-auto">
            Comparez les meilleures offres professionnelles pour chauffeurs de taxi.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis?type=rcpro" arrow>
              Démarrer mon devis
            </CtaLink>
            <a
              href="tel:0189711876"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/30 bg-background px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              01 89 71 18 76
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
