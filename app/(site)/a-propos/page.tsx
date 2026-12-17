import { Award, Clock, ShieldCheck, Users } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Indépendance",
    desc: "Courtier indépendant, nous travaillons exclusivement dans votre intérêt, sans contrainte d'une compagnie d'assurance.",
  },
  {
    icon: Users,
    title: "Proximité",
    desc: "Une relation de confiance et durable avec chaque client, basée sur l'écoute et la transparence.",
  },
  {
    icon: Award,
    title: "Expertise",
    desc: "Des conseillers certifiés, formés en continu, pour vous offrir les meilleurs conseils et les meilleures couvertures.",
  },
  {
    icon: Clock,
    title: "Réactivité",
    desc: "Une prise en charge rapide de vos demandes et un suivi personnalisé à chaque étape de votre contrat.",
  },
]

export const metadata = pageMetadata("/a-propos", {
  title: "À propos : cabinet de courtage en assurance indépendant",
  description: "Découvrez Safe Courtage, cabinet de courtage en assurance indépendant, au service des particuliers et des professionnels.",
})

export default function AProposPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              Notre cabinet
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
              À propos de Safe Courtage
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/70 leading-relaxed max-w-2xl">
              Safe Courtage est un cabinet de courtage en assurance indépendant, fondé avec une mission claire : vous aider à trouver la meilleure protection au meilleur prix, en toute transparence.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Qui sommes-nous ?</h2>
            <p className="text-foreground/70 leading-relaxed">
              Safe Courtage est un cabinet de courtage en assurances enregistré à l'ORIAS. En tant que courtier indépendant, nous ne sommes liés à aucune compagnie d'assurance : notre seul engagement est envers vous.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Nous vous proposons un service complet de comparaison, de conseil et de souscription pour toutes vos assurances : santé, prévoyance, habitation, auto, emprunteur, et bien d'autres.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Notre équipe de conseillers certifiés est disponible du lundi au vendredi, de 9h à 18h, pour répondre à toutes vos questions et vous accompagner dans vos démarches.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden h-80 sm:h-96 bg-primary/10">
            <img
              src="/images/4.jpg"
              alt="L'équipe Safe Courtage"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary/5 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Nos valeurs</h2>
            <p className="mt-3 text-foreground/70 max-w-xl mx-auto">
              Ce qui nous guide au quotidien dans notre mission de conseil et d'accompagnement.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-background p-6 border border-primary/10">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="size-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden h-80 sm:h-96 bg-primary/10 order-2 lg:order-1">
            <img
              src="/images/5.jpg"
              alt="Conseil en assurance Safe Courtage"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-5 order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Notre engagement</h2>
            <p className="text-foreground/70 leading-relaxed">
              Nous sélectionnons rigoureusement nos partenaires assureurs pour vous proposer uniquement des contrats de qualité, adaptés à vos besoins et à votre budget.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Que vous cherchiez à protéger votre santé, votre logement, votre véhicule ou votre famille, nous analysons votre situation pour vous recommander la solution la plus pertinente.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Et parce que vos besoins évoluent, nous assurons un suivi régulier de vos contrats pour nous assurer qu'ils restent toujours adaptés à votre situation.
            </p>
            <CtaLink href="/contact" tone="soft" arrow={false}>
              Nous contacter
            </CtaLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-primary/10 p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">Prêt à trouver la meilleure assurance ?</h2>
          <p className="mt-3 text-foreground/70 max-w-xl mx-auto">
            Obtenez votre devis personnalisé en 2 minutes, sans engagement.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <CtaLink href="/devis" arrow>
              Mon devis gratuit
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
