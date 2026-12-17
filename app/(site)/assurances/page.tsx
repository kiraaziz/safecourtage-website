import Link from "next/link"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const PRODUCTS = [
  {
    category: "Santé & Prévoyance",
    items: [
      { label: "Mutuelle Santé", href: "/mutuelle-sante", desc: "Complémentaire santé individuelle et familiale" },
      { label: "Mutuelle Senior", href: "/mutuelle-senior", desc: "Couverture santé adaptée aux plus de 60 ans" },
      { label: "Mutuelle Collective", href: "/mutuelle-collective", desc: "Couverture santé pour les entreprises" },
      { label: "Assurance Prévoyance", href: "/assurance-prevoyance", desc: "Protection des revenus et de la famille" },
      { label: "Prévoyance TNS", href: "/prevoyance-tns", desc: "Prévoyance dédiée aux travailleurs non-salariés" },
      { label: "Prévoyance Entreprise", href: "/prevoyance-entreprise", desc: "Prévoyance collective pour les salariés" },
      { label: "Assurance IJH", href: "/assurance-ijh", desc: "Indemnités journalières hospitalières" },
      { label: "Plan Épargne Retraite", href: "/plan-epargne-retraite-per", desc: "Préparation de la retraite avec avantages fiscaux" },
    ],
  },
  {
    category: "Habitation & Vie",
    items: [
      { label: "Assurance Habitation", href: "/assurance-habitation", desc: "Protection de votre logement et de vos biens" },
      { label: "Assurance Emprunteur", href: "/assurance-emprunteur", desc: "Protection de votre prêt immobilier" },
      { label: "Assurance Obsèques", href: "/assurance-obseques", desc: "Couverture des frais funéraires" },
      { label: "Garantie Accident de la Vie", href: "/assurance-accident-de-la-vie", desc: "Indemnisation des accidents du quotidien" },
      { label: "Protection Juridique", href: "/assurance_juridique", desc: "Défense de vos droits et intérêts" },
      { label: "Assurance Animaux", href: "/assurance_animaux", desc: "Soins vétérinaires remboursés" },
    ],
  },
  {
    category: "Auto & Véhicules",
    items: [
      { label: "Assurance Auto", href: "/assurance_auto", desc: "Assurance pour votre véhicule personnel" },
      { label: "Assurance Temporaire Auto", href: "/assurance-temporaire-auto", desc: "Couverture courte durée pour votre voiture" },
      { label: "Assurance Moto", href: "/assurance-moto", desc: "Protection pour votre moto" },
      { label: "Assurance Scooter", href: "/assurance-scooter", desc: "Protection pour votre scooter" },
      { label: "Assurance Camping-Car", href: "/assurance-camping-car", desc: "Protection de votre camping-car" },
      { label: "Assurance Caravane", href: "/assurance-caravane", desc: "Protection de votre caravane" },
      { label: "Assurance Vélo", href: "/assurance-velo-en-france", desc: "Protection de votre vélo ou VAE" },
      { label: "Assurance Trottinette", href: "/assurance-trottinette-en-france", desc: "Protection de votre trottinette électrique" },
      { label: "Véhicule sans permis", href: "/assurance-vehicule-sans-permis", desc: "Assurance pour voiturettes sans permis" },
    ],
  },
  {
    category: "Professionnels",
    items: [
      { label: "Véhicule Pro", href: "/assurance-vehicule-pro", desc: "Flotte et véhicules professionnels" },
      { label: "Assurance VTC", href: "/assurance-vtc-france", desc: "Protection pour les chauffeurs VTC" },
      { label: "Assurance Taxi", href: "/assurance-taxi", desc: "Protection pour les taxis" },
    ],
  },
]

export const metadata = pageMetadata("/assurances", {
  title: "Toutes nos assurances",
  description: "Découvrez toute la gamme d'assurances proposées par Safe Courtage : santé, auto, habitation, prévoyance et bien plus.",
})

export default function AssurancesPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Nos produits
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
            Toutes nos assurances
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-foreground/70">
            Safe Courtage vous accompagne sur toute la gamme des risques de la vie quotidienne, pour les particuliers comme pour les professionnels.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <CtaLink href="/devis" arrow>
              Mon devis gratuit
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        {PRODUCTS.map((group) => (
          <div key={group.category}>
            <h2 className="text-xl font-bold text-navy mb-6 pb-3 border-b border-primary/20">
              {group.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col gap-1.5 rounded-2xl border border-border/50 bg-background p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
                >
                  <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                  <span className="text-sm text-foreground/60">{item.desc}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-primary/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Besoin d'un conseil personnalisé ?</h2>
          <p className="mt-3 text-foreground/70 max-w-xl mx-auto">
            Nos conseillers vous répondent du lundi au vendredi, de 9h à 18h, pour vous aider à trouver la meilleure couverture.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis" arrow>
              Obtenir un devis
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
