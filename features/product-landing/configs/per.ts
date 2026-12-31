import { Briefcase, Clock, Headset, TrendingUp, UserRound } from "lucide-react"
import { formatEuro, type PerAnswers, type PerStatus, simulatePer } from "@/lib/per/simulation"
import { type LandingConfig, makeSteps, type SimulatorShowcase } from "../types"

/** A single person, no children, monthly payments, retiring at 64. */
function example(status: PerStatus, age: number, income: number, monthly: number) {
  const answers: PerAnswers = {
    status,
    age,
    retirementAge: 64,
    income,
    family: "seul",
    children: "0",
    spouseIncome: 0,
    mode: "mensuel",
    initial: 0,
    monthly,
  }
  return simulatePer(answers)
}

const HERO_EXAMPLE = example("salarie", 40, 42_500, 200)

const TABLE_ROWS = [
  { label: "Salarié, 30 ans, 35 000 € de revenu", simulation: example("salarie", 30, 35_000, 100) },
  { label: "Salarié, 40 ans, 42 500 € de revenu", simulation: HERO_EXAMPLE },
  { label: "Indépendant, 35 ans, 65 000 € de revenu", simulation: example("independant", 35, 65_000, 300) },
  { label: "Cadre, 50 ans, 100 000 € de revenu", simulation: example("salarie", 50, 100_000, 500) },
] as const

const perShowcase: SimulatorShowcase = {
  coverage: "advantages",
  advisorLine: "Un conseiller affine votre simulation",
  heroCard: {
    caption: "Exemple · 40 ans, 200 € / mois",
    label: "Capital estimé à 64 ans",
    value: formatEuro(HERO_EXAMPLE.capital),
    rows: [
      { label: "Économie d'impôt", value: `${formatEuro(HERO_EXAMPLE.yearlyTaxSaving)} / an` },
      { label: "Effort réel", value: `${formatEuro(HERO_EXAMPLE.monthlyEffort)} / mois` },
      { label: "Total versé", value: formatEuro(HERO_EXAMPLE.totalPaid) },
    ],
  },
  table: {
    highlight: 1,
    columns: ["Versement", "Capital à 64 ans", "Économie d'impôt", "Effort réel"],
    rows: TABLE_ROWS.map(({ label, simulation }) => ({
      label,
      values: [
        `${formatEuro(simulation.yearlyPayment / 12)} / mois`,
        formatEuro(simulation.capital),
        `${formatEuro(simulation.yearlyTaxSaving)} / an`,
        `${formatEuro(simulation.monthlyEffort)} / mois`,
      ],
    })),
  },
}

export const perLanding: LandingConfig = {
  productType: "emprunteur",
  breadcrumb: "Plan Épargne Retraite (PER)",
  meta: {
    title: "Plan Épargne Retraite (PER) : simulation gratuite",
    description:
      "Préparez votre retraite avec un PER individuel : versements déductibles, fiscalité avantageuse, sortie en capital ou rente. Simulation gratuite avec un conseiller Safe Courtage.",
  },
  hero: {
    titleStart: "Plan Épargne Retraite :",
    titleAccent: "préparez votre retraite et défiscalisez",
    bullets: ["Versements déductibles de votre revenu imposable", "Sortie en capital ou en rente à la retraite"],
    pickerLabel: "Mon profil",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour estimer votre effort d'épargne et votre avantage fiscal." },
    { icon: TrendingUp, title: "Jusqu'à 10 % du revenu", text: "déductible de votre revenu imposable par an." },
    { icon: Headset, title: "Conseiller expert", text: "pour choisir le bon support d'investissement selon votre profil." },
  ],
  prices: {
    title: "Combien rapporte un PER ?",
    intro:
      "Le capital dépend de vos versements et du temps jusqu'à la retraite ; l'économie d'impôt, de votre tranche d'imposition. Quelques exemples calculés avec notre simulateur.",
    rowHeader: "Profil",
    reference: { beneficiaries: "salarie", regimeSocial: "seul", age: 40 },
    rows: [
      { label: "Début d'épargne à 30 ans", beneficiaries: "salarie", regimeSocial: "seul", age: 30 },
      { label: "Début d'épargne à 40 ans", beneficiaries: "salarie", regimeSocial: "seul", age: 40 },
      { label: "TNS 35 ans", beneficiaries: "independant", regimeSocial: "independant", age: 35 },
      { label: "Dirigeant 50 ans", beneficiaries: "salarie", regimeSocial: "fonctionnaire", age: 50 },
    ],
    note: "Exemples pour une personne seule sans enfant, départ à 64 ans, rendement de 4 % par an net de frais (non garanti), avant fiscalité à la sortie. Votre conseiller personnalise la simulation.",
  },
  guarantees: {
    title: "Quels sont les avantages du PER individuel ?",
    intro:
      "Le Plan Épargne Retraite (PER) est le produit d'épargne retraite de référence depuis 2019. Il remplace le PERP et le contrat Madelin.",
    examples: {
      capitalEmprunte: "Déductibilité fiscale : versements déductibles du revenu imposable jusqu'au plafond annuel",
      garantieDeces: "Sortie flexible : capital, rente viagère ou mixte à la retraite ou en cas de déblocage anticipé",
      quotiteCouvert: "Déblocage anticipé dans 6 cas légaux : achat résidence principale, décès du conjoint, surendettement…",
      couvertureInvalidite: "Transmission : capital restant versé aux héritiers avec avantages successoraux",
    },
  },
  profiles: {
    title: "Le PER : pour quel profil ?",
    intro: "Le PER est adapté aux actifs qui souhaitent préparer leur retraite tout en réduisant leur impôt sur le revenu.",
    items: [
      {
        icon: UserRound,
        title: "Salarié fortement imposé",
        text: "Tranche marginale à 30 % ou 41 % : chaque euro versé sur un PER génère une économie d'impôt immédiate.",
        beneficiaries: "salarie",
        cta: "Simuler mon PER",
      },
      {
        icon: Briefcase,
        title: "TNS / Libéral",
        text: "Le PER remplace avantageusement le contrat Madelin avec plus de flexibilité et un plafond de déduction plus élevé.",
        beneficiaries: "independant",
        cta: "Simuler mon PER",
      },
      {
        icon: UserRound,
        title: "Proche de la retraite",
        text: "À 50-60 ans, intensifiez les versements pour maximiser l'avantage fiscal sur les dernières années d'activité.",
        beneficiaries: "salarie",
        cta: "Simuler mon PER",
      },
      {
        icon: TrendingUp,
        title: "Primo-épargnant",
        text: "Dès 25-30 ans, un effort modeste sur une longue durée crée un capital significatif grâce aux intérêts composés.",
        beneficiaries: "salarie",
        cta: "Simuler mon PER",
      },
    ],
  },
  steps: makeSteps(
    "Votre statut (salarié, TNS, fonctionnaire) et votre tranche marginale d'imposition.",
    "Votre âge, revenu annuel et objectif de capital à la retraite.",
  ),
  sections: [
    {
      title: "PER vs assurance vie : laquelle choisir ?",
      paragraphs: [
        "Le PER est préférable si vous êtes fortement imposé et souhaitez déduire vos versements immédiatement. L'assurance vie est plus souple (sortie à tout moment) et avantageuse après 8 ans pour la transmission.",
        "Votre conseiller Safe Courtage vous aide à arbitrer selon votre horizon et vos objectifs.",
      ],
    },
    {
      title: "Plafond de déductibilité du PER",
      paragraphs: [
        "Pour un salarié, le plafond annuel de déduction est de 10 % du revenu net imposable de l'année N-1, dans la limite de 8 fois le PASS. Pour un TNS, ce plafond peut atteindre 10 % du bénéfice imposable + 15 % de la fraction du bénéfice comprise entre 1 et 8 PASS.",
      ],
    },
  ],
  faq: [
    {
      q: "Peut-on débloquer son PER avant la retraite ?",
      a: [
        "Oui, dans 6 cas prévus par la loi : achat de la résidence principale (uniquement pour les versements volontaires), décès du conjoint ou partenaire PACS, invalidité du titulaire ou d'un enfant, surendettement, expiration des droits au chômage, cessation d'activité suite à une liquidation judiciaire.",
      ],
    },
    {
      q: "Le PER est-il transmissible en cas de décès ?",
      a: [
        "Oui. En cas de décès avant la retraite, le capital est versé aux bénéficiaires désignés dans le contrat, avec des avantages successoraux similaires à l'assurance vie : exonération jusqu'à 152 500 € par bénéficiaire si le décès survient avant 70 ans.",
      ],
    },
    {
      q: "Peut-on transférer un ancien PERP ou Madelin vers un PER ?",
      a: [
        "Oui. Le transfert d'un PERP, Madelin, PERCO ou Article 83 vers un PER individuel est possible sans frais (depuis 2020) et sans perte de l'antériorité fiscale. Votre conseiller Safe Courtage s'occupe des formalités.",
      ],
    },
  ],
  finalCta: {
    title: "Préparez votre retraite et défiscalisez dès aujourd'hui.",
    text: "Simulez votre PER en 2 minutes avec un conseiller Safe Courtage, gratuitement et sans engagement.",
  },
  ctaLabel: "Simuler mon PER",
  quoteUrl: "/simulateur-per",
  showcase: perShowcase,
}
