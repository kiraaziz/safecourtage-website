import { Clock, Mail, Phone } from "lucide-react"
import { CtaLink } from "@/components/global/CtaLink"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("/contact", {
  title: "Contact",
  description: "Contactez Safe Courtage pour toute question sur vos assurances. Nos conseillers sont disponibles du lundi au vendredi, de 9h à 18h.",
})

export default function ContactPage() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/15 via-primary/5 to-transparent pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            Contactez-nous
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy leading-tight">
            Parlons de votre assurance
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-foreground/70">
            Notre équipe de conseillers est à votre disposition pour répondre à toutes vos questions et vous accompagner dans votre choix d'assurance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">Nos coordonnées</h2>
              <div className="space-y-5">
                <a
                  href="tel:0189711876"
                  className="flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 transition-colors hover:bg-primary/10"
                >
                  <div className="size-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                    <Phone className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Téléphone</p>
                    <p className="text-primary font-bold text-lg">01 89 71 18 76</p>
                    <p className="text-sm text-foreground/60">Appel non surtaxé</p>
                  </div>
                </a>

                <a
                  href="https://call.safecourtage.fr/airCall"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-border/50 bg-background p-5 transition-colors hover:border-primary/20 hover:bg-primary/5"
                >
                  <div className="size-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <Mail className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Prise de rendez-vous</p>
                    <p className="text-sm text-foreground/60">Planifiez un appel avec un conseiller</p>
                    <p className="text-primary text-sm font-medium mt-0.5">Réserver un créneau →</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-border/50 bg-background p-5">
                  <div className="size-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                    <Clock className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Horaires d'ouverture</p>
                    <p className="text-sm text-foreground/70">Lundi – Vendredi : 9h00 – 18h00</p>
                    <p className="text-sm text-foreground/60">Fermé les week-ends et jours fériés</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-navy mb-4">Besoin d'un devis ?</h3>
              <p className="text-foreground/70 text-sm mb-4">
                Obtenez votre devis personnalisé en 2 minutes, directement en ligne, sans engagement.
              </p>
              <CtaLink href="/devis" arrow>
                Mon devis gratuit en 2 min
              </CtaLink>
            </div>
          </div>

          <div className="rounded-3xl bg-primary/5 border border-primary/10 p-8 sm:p-10">
            <h2 className="text-xl font-bold text-navy mb-2">Questions fréquentes</h2>
            <p className="text-sm text-foreground/60 mb-6">Quelques réponses rapides avant d'appeler</p>
            <div className="space-y-5">
              {[
                {
                  q: "Comment obtenir un devis ?",
                  a: "Remplissez notre formulaire en ligne en 2 minutes ou appelez-nous directement.",
                },
                {
                  q: "Puis-je résilier mon contrat actuel ?",
                  a: "Oui, nous vous accompagnons dans la résiliation de votre ancien contrat lors de votre souscription.",
                },
                {
                  q: "Quand ma nouvelle assurance entre-t-elle en vigueur ?",
                  a: "En général le lendemain de la souscription, parfois le jour même selon les produits.",
                },
                {
                  q: "Proposez-vous des contrats pour les professionnels ?",
                  a: "Oui, nous couvrons les TNS, les flottes de véhicules, les mutuelles collectives et bien plus.",
                },
              ].map(({ q, a }) => (
                <div key={q} className="border-b border-primary/10 pb-4 last:border-0 last:pb-0">
                  <p className="font-semibold text-foreground text-sm mb-1">{q}</p>
                  <p className="text-sm text-foreground/65 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
