import { Briefcase, Clock, Headset, PiggyBank, Shield } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const prevoyanceTnsLanding: LandingConfig = {
  productType: "prevoyance",
  breadcrumb: "Prévoyance TNS",
  meta: {
    title: "Prévoyance TNS et indépendant : devis gratuit | Safe Courtage",
    description:
      "Prévoyance spéciale TNS, auto-entrepreneur et profession libérale : maintien de revenus, capital décès, invalidité. Contrat Madelin déductible. Devis gratuit.",
  },
  hero: {
    titleStart: "Prévoyance TNS :",
    titleAccent: "protégez vos revenus d'indépendant",
    bullets: ["Arrêt de travail : revenus maintenus dès le 1er jour", "Contrat Madelin déductible du BIC/BNC"],
    pickerLabel: "Mon statut TNS",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules dédiées aux indépendants et TNS." },
    { icon: PiggyBank, title: "Déductible Madelin", text: "cotisations déductibles du revenu imposable (art. 154 bis CGI)." },
    { icon: Headset, title: "Expert TNS", text: "votre conseiller connaît les spécificités du régime social TNS." },
  ],
  prices: {
    title: "Combien coûte une prévoyance TNS en 2025 ?",
    intro:
      "Le tarif d'une prévoyance TNS dépend de l'âge, du revenu à protéger et de la franchise choisie. Voici des tarifs indicatifs.",
    rowHeader: "Profil TNS",
    reference: { beneficiaries: "tns", regimeSocial: "seul", age: 35 },
    rows: [
      { label: "Auto-entrepreneur 30 ans", beneficiaries: "tns", age: 30, regimeSocial: "seul" },
      { label: "Libéral 35 ans", beneficiaries: "tns", age: 35, regimeSocial: "marie" },
      { label: "Artisan / commerçant 40 ans", beneficiaries: "tns", age: 40, regimeSocial: "marie-enfants" },
      { label: "Gérant majoritaire 45 ans", beneficiaries: "dirigeant", age: 45, regimeSocial: "marie" },
    ],
    note: "Tarifs indicatifs, confirmés après questionnaire de santé et analyse de votre situation.",
  },
  guarantees: {
    title: "Quelles garanties choisir pour un TNS ?",
    intro:
      "Le régime social des indépendants verse des IJ faibles et tardives. Une prévoyance complémentaire doit couvrir au minimum ces quatre postes.",
    examples: {
      ijh: "Indemnité journalière dès 15 jours d'arrêt (ou 1er jour d'hospitalisation)",
      invalidite: "Rente invalidité si IPP ≥ 33 % ou IPT confirmée par expertise médicale",
      deces: "Capital décès & PTIA versé aux bénéficiaires désignés",
      itt: "Maintien de revenu pendant l'incapacité temporaire totale de travail",
    },
    note: "Le TNS doit prévoir une franchise courte (15 à 30 jours) car les IJ du régime SSI sont très limitées en début d'arrêt.",
  },
  profiles: {
    title: "Quelle prévoyance selon votre activité TNS ?",
    intro: "Chaque statut d'indépendant a ses spécificités en matière de couverture sociale.",
    items: [
      {
        icon: Briefcase,
        title: "Auto-entrepreneur",
        text: "Le régime micro-social offre peu de protection. Même une couverture ITT de base change tout en cas d'arrêt prolongé.",
        beneficiaries: "tns",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: Briefcase,
        title: "Profession libérale",
        text: "CIPAV ou CARMF : votre caisse de retraite verse des IJ, mais elles restent insuffisantes. Un complément prévoyance s'impose.",
        beneficiaries: "tns",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: Briefcase,
        title: "Artisan / Commerçant",
        text: "Affilié à la SSI, vous percevez 50 % du revenu journalier net dès le 4e jour. Un contrat Madelin comble la différence.",
        beneficiaries: "tns",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: Shield,
        title: "Gérant majoritaire SARL",
        text: "Comme TNS, vous êtes peu protégé par le régime général. Un contrat prévoyance haut de gamme protège vous et votre société.",
        beneficiaries: "dirigeant",
        cta: "Comparer ma prévoyance",
      },
    ],
  },
  steps: makeSteps(
    "Votre statut exact : auto-entrepreneur, libéral, artisan, commerçant ou dirigeant.",
    "Revenu à protéger, franchise souhaitée et garanties prioritaires.",
  ),
  sections: [
    {
      title: "Le contrat Madelin : un avantage fiscal unique",
      paragraphs: [
        "Le contrat Madelin permet aux TNS de déduire leurs cotisations de prévoyance de leur revenu imposable (BIC ou BNC). La déduction est plafonnée à 7 % du plafond annuel de la Sécurité sociale + 1,75 % du revenu professionnel dans la limite de 8 fois le plafond.",
        "Votre conseiller calcule votre enveloppe Madelin précise selon votre situation.",
      ],
    },
  ],
  faq: [
    {
      q: "Combien touche un TNS en arrêt maladie sans prévoyance ?",
      a: [
        "Un TNS affilié à la SSI reçoit des IJ égales à 1/730e du revenu annuel net, plafonné à 1 Pass, avec un délai de carence de 3 jours pour maladie et 1 jour pour accident. Pour un revenu de 40 000 €/an, l'IJ nette est d'environ 55 €/jour, soit bien inférieure à votre coût de vie.",
      ],
    },
    {
      q: "Un auto-entrepreneur peut-il souscrire un contrat Madelin ?",
      a: [
        "Non. Le contrat Madelin est réservé aux TNS relevant d'un régime réel (BIC ou BNC). Les micro-entrepreneurs sous régime micro-fiscal ne peuvent pas y accéder. En revanche, ils peuvent souscrire un contrat de prévoyance individuelle classique non-Madelin.",
      ],
    },
    {
      q: "Peut-on cumuler prévoyance TNS et prévoyance salarié ?",
      a: ["Si vous cumulez un statut salarié et une activité TNS, vous pouvez cumuler les deux protections dans la limite des revenus à couvrir."],
    },
  ],
  finalCta: {
    title: "Protégez votre activité et vos revenus.",
    text: "Comparez les prévoyances TNS en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les prévoyances TNS",
}
