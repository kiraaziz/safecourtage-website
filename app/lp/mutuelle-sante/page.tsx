import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, Star, Phone, ArrowRight, ShieldCheck, Users, Clock, TrendingDown } from "lucide-react"

export const metadata: Metadata = {
  title: "Mutuelle Santé — Économisez jusqu'à -30% | Safe Courtage",
  description: "Comparez les meilleures mutuelles santé et économisez jusqu'à 30%. Devis gratuit en 2 minutes, sans engagement.",
  robots: { index: false, follow: false },
}

const BENEFITS = [
  { icon: TrendingDown, text: "Jusqu'à -30 % sur votre cotisation actuelle" },
  { icon: ShieldCheck, text: "Remboursements optique, dentaire, hospitalisation" },
  { icon: Clock, text: "Couverture en 24h, résiliation de l'ancien contrat incluse" },
  { icon: Users, text: "Couverture individuelle, famille ou senior" },
]

const INCLUDES = [
  "Consultations médecin généraliste et spécialiste",
  "Hospitalisations et frais de séjour",
  "Remboursements optique (lunettes & lentilles)",
  "Soins dentaires et prothèses",
  "Médecines douces (ostéo, kiné…)",
  "Médicaments et analyses biologiques",
]

const TESTIMONIALS = [
  {
    name: "Marie D.",
    rating: 5,
    text: "J'ai économisé 45 € par mois par rapport à ma mutuelle précédente, avec les mêmes garanties. Super service !",
  },
  {
    name: "Thierry M.",
    rating: 5,
    text: "Comparateur simple et efficace. Mon conseiller m'a guidé et j'ai souscrit en moins d'une heure.",
  },
  {
    name: "Sophie L.",
    rating: 5,
    text: "Résiliation de l'ancien contrat prise en charge par Safe Courtage. Zéro démarche de ma part.",
  },
]

const PARTNERS = [
  { src: "https://safecourtage.fr/wp-content/uploads/2023/01/april-1-e1672739297517.png", alt: "April" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/neoliane-png.png", alt: "Néoliane" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-fma-assurances@2x.png", alt: "FMA Assurances" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo_Alptis-e1695997946343.png", alt: "Alptis" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/assurema.png", alt: "Assurema" },
]

export default function LpMutuelleSantePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary/15 via-primary/8 to-background pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              {/* Badge */}
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <ShieldCheck className="size-4" />
                Courtier indépendant — 100% gratuit
              </span>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Mutuelle santé :{" "}
                <span className="text-primary">économisez jusqu'à -30 %</span> sans changer de médecin
              </h1>

              <p className="text-base text-foreground/70 leading-relaxed sm:text-lg">
                Comparez plus de 20 mutuelles en 2 minutes. Nos conseillers prennent en charge la résiliation de votre ancien contrat.
              </p>

              {/* Benefits mini-list */}
              <ul className="space-y-2.5">
                {BENEFITS.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm font-medium text-foreground/80">
                    <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>

              {/* Primary CTA */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href="/devis?type=sante"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-cta px-8 text-base font-bold text-cta-foreground shadow-lg shadow-cta/30 transition-all hover:bg-cta-hover hover:shadow-cta/40 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Comparer gratuitement
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <a
                  href="tel:0189711876"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-primary/30 bg-background px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  <Phone className="size-4" />
                  01 89 71 18 76
                </a>
              </div>

              {/* Trust micro-copy */}
              <p className="text-xs text-foreground/50">
                Sans engagement · Devis gratuit · Réponse en 2 minutes
              </p>
            </div>

            {/* Right column — visual card */}
            <div className="relative hidden lg:block">
              <div className="relative overflow-hidden rounded-3xl bg-primary/10 p-8">
                <img
                  src="/images/6.jpg"
                  alt="Couple heureux avec leur mutuelle santé"
                  className="rounded-2xl object-cover w-full h-72"
                />
                {/* Floating badge */}
                <div className="absolute -right-3 top-10 rounded-2xl bg-white px-5 py-4 shadow-xl">
                  <p className="text-3xl font-bold text-primary">-30%</p>
                  <p className="text-xs text-foreground/60 mt-0.5">d'économies<br/>en moyenne</p>
                </div>
                <div className="absolute -left-3 bottom-16 rounded-2xl bg-white px-5 py-4 shadow-xl">
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-xs font-semibold text-foreground">+2 000 clients satisfaits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERS STRIP ───────────────────────────────────── */}
      <section className="border-y border-border/40 bg-muted/30 py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-foreground/40 mb-5">
            Nos partenaires assureurs
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {PARTNERS.map((p) => (
              <img
                key={p.alt}
                src={p.src}
                alt={p.alt}
                className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity sm:h-10"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ──────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Garanties incluses
              </span>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl mb-6">
                Une couverture santé complète, au meilleur prix
              </h2>
              <ul className="space-y-3">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-primary/5 border border-primary/10 p-8">
              <h3 className="text-lg font-bold text-navy mb-5">Comment ça marche ?</h3>
              <div className="space-y-5">
                {[
                  { step: "01", title: "Remplissez le formulaire", desc: "2 minutes pour indiquer vos besoins et votre situation." },
                  { step: "02", title: "Comparez les offres", desc: "Jusqu'à 20 mutuelles comparées en temps réel, avec détail des garanties." },
                  { step: "03", title: "Souscrivez en ligne", desc: "Votre conseiller vous accompagne et gère la résiliation de votre ancien contrat." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-4">
                    <span className="text-3xl font-bold text-primary/20 leading-none shrink-0">{step}</span>
                    <div>
                      <p className="font-semibold text-foreground">{title}</p>
                      <p className="text-sm text-foreground/65 mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/devis?type=sante"
                className="mt-6 inline-flex w-full h-12 items-center justify-center gap-2 rounded-full bg-cta text-sm font-bold text-cta-foreground transition-all hover:bg-cta-hover"
              >
                Commencer la comparaison
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="bg-primary/5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl mb-10">
            Ce que disent nos clients
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {TESTIMONIALS.map(({ name, rating, text }) => (
              <div key={name} className="rounded-2xl bg-background border border-primary/10 p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed mb-4">"{text}"</p>
                <p className="text-sm font-semibold text-foreground">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Prêt à faire des économies sur votre mutuelle ?
          </h2>
          <p className="mt-3 text-foreground/70">
            Devis gratuit et sans engagement. Nos conseillers vous rappellent sous 2h.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/devis?type=sante"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-cta px-8 text-base font-bold text-cta-foreground shadow-lg shadow-cta/30 transition-all hover:bg-cta-hover hover:-translate-y-0.5 sm:w-auto"
            >
              Mon devis gratuit en 2 min
              <ArrowRight className="size-5" />
            </Link>
            <a
              href="tel:0189711876"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-background px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 sm:w-auto"
            >
              <Phone className="size-4" />
              Appeler un conseiller
            </a>
          </div>
          <p className="mt-5 text-xs text-foreground/40">
            Safe Courtage — Courtier indépendant enregistré à l'ORIAS · Contrôlé par l'ACPR
          </p>
        </div>
      </section>
    </>
  )
}
