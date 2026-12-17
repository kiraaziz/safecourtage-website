import { CheckCircle2 } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const COVERAGE = [
  "Responsabilité civile obligatoire",
  "Couverture de 1 jour à 90 jours",
  "Protection dommages tous accidents en option",
  "Assistance 24h/24 en cas de panne",
  "Attestation immédiate en ligne",
  "Véhicule prêté, loué ou de dépannage",
]

const FAQ = [
  {
    q: "Quand a-t-on besoin d'une assurance auto temporaire ?",
    a: "Elle est utile lors d'un prêt de véhicule à un proche, pour conduire une voiture achetée en attendant son assurance définitive, ou pour un déplacement occasionnel avec un véhicule non assuré à votre nom.",
  },
  {
    q: "Combien de temps dure une assurance temporaire ?",
    a: "Elle peut couvrir de 1 à 90 jours selon vos besoins. Elle est souscrite pour une durée précise et non renouvelable automatiquement.",
  },
  {
    q: "Quelle est la différence avec une assurance auto classique ?",
    a: "L'assurance temporaire est valable pour une durée courte et déterminée à l'avance. Elle est plus flexible mais ne remplace pas une assurance annuelle pour un usage régulier.",
  },
]

export const metadata = pageMetadata("/assurance-temporaire-auto", {
  title: "Assurance Auto Temporaire",
  description: "Assurance auto temporaire de 1 à 90 jours. Idéale pour un prêt de véhicule ou un usage ponctuel. Obtenez votre devis en 2 minutes.",
})

export default function AssuranceTemporaireAutoPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Assurance courte durée
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
              Assurance auto temporaire
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-xl">
              Besoin d'assurer un véhicule pour quelques jours ou quelques semaines ? Notre assurance auto temporaire vous couvre immédiatement, sans engagement long terme.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="/devis?type=auto" arrow>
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
            <img src="/images/4.jpg" alt="Assurance auto temporaire" className="w-full h-full object-cover" />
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
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Obtenez votre devis immédiat</h2>
          <p className="mt-3 text-foreground/70 max-w-lg mx-auto">
            Couverture rapide, sans engagement, avec attestation en ligne.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis?type=auto" arrow>
              Démarrer mon devis
            </CtaLink>
          </div>
        </div>
      </section>
    </div>
  )
}
