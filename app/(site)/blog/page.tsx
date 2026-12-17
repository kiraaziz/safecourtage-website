import { BookOpen } from "lucide-react"
import Link from "next/link"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const FEATURED_TOPICS = [
  { label: "Mutuelle santé", href: "/mutuelle-sante", desc: "Comment choisir sa complémentaire santé ?" },
  { label: "Assurance emprunteur", href: "/assurance-emprunteur", desc: "Économisez sur votre assurance de prêt immobilier" },
  { label: "Assurance habitation", href: "/assurance-habitation", desc: "Tout savoir sur la couverture de votre logement" },
  { label: "Assurance auto", href: "/assurance_auto", desc: "Choisir la bonne garantie pour votre véhicule" },
  { label: "Prévoyance", href: "/assurance-prevoyance", desc: "Protéger vos revenus et votre famille" },
  { label: "Plan Épargne Retraite", href: "/plan-epargne-retraite-per", desc: "Préparer sa retraite avec avantages fiscaux" },
]

export const metadata = pageMetadata("/blog", {
  title: "Guides pratiques assurance",
  description: "Guides et conseils pour bien choisir votre assurance : santé, auto, habitation, prévoyance et bien plus avec Safe Courtage.",
})

export default function BlogPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Guides pratiques
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
            Nos guides assurance
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-foreground/70">
            Des conseils d'experts pour vous aider à comprendre, comparer et choisir la meilleure assurance pour votre situation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl border border-primary/20 bg-primary/5 p-8 sm:p-12 flex flex-col items-center text-center mb-16">
          <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
            <BookOpen className="size-8 text-primary" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-navy">Guides en cours de rédaction</h2>
          <p className="mt-3 text-foreground/70 max-w-lg">
            Notre équipe prépare des guides complets sur chaque type d'assurance. En attendant, vous pouvez consulter nos pages produits pour trouver les meilleures offres.
          </p>
        </div>

        <h2 className="text-xl font-bold text-navy mb-6">Explorez nos produits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_TOPICS.map((topic) => (
            <Link
              key={topic.href}
              href={topic.href}
              className="group flex flex-col gap-2 rounded-2xl border border-border/50 bg-background p-6 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
            >
              <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {topic.label}
              </span>
              <span className="text-sm text-foreground/60">{topic.desc}</span>
              <span className="text-xs text-primary mt-1 font-medium">En savoir plus →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-primary/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Une question sur votre assurance ?</h2>
          <p className="mt-3 text-foreground/70 max-w-xl mx-auto">
            Nos conseillers sont disponibles du lundi au vendredi, de 9h à 18h, pour vous accompagner.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis" arrow>
              Obtenir un devis gratuit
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
