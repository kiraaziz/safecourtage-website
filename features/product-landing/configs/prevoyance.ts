import { Briefcase, Clock, Headset, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const prevoyanceLanding: LandingConfig = {
  productType: "prevoyance",
  breadcrumb: "Assurance prévoyance",
  meta: {
    title: "Assurance prévoyance individuelle : devis gratuit | Safe Courtage",
    description:
      "Comparez 3 formules de prévoyance individuelle : décès, PTIA, incapacité de travail (ITT) et invalidité. Tarif indicatif immédiat, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Prévoyance individuelle :",
    titleAccent: "protégez vos revenus et votre famille",
    bullets: ["Maintien de salaire en cas d'arrêt de travail", "Capital décès versé à vos proches"],
    pickerLabel: "Mon statut",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules adaptées à votre statut professionnel." },
    { icon: PiggyBank, title: "Dès 20 €/mois", text: "pour une couverture décès & PTIA de base." },
    { icon: Headset, title: "Conseiller dédié", text: "pour construire votre couverture sur mesure." },
  ],
  prices: {
    title: "Combien coûte une assurance prévoyance en 2025 ?",
    intro:
      "Le tarif dépend de l'âge, du statut professionnel et du niveau des garanties. Voici des tarifs indicatifs pour un salarié en bonne santé.",
    rowHeader: "Statut",
    reference: { beneficiaries: "salarie", regimeSocial: "seul", age: 35 },
    rows: [
      { label: "Salarié 30 ans", beneficiaries: "salarie", age: 30, regimeSocial: "seul" },
      { label: "Salarié 40 ans", beneficiaries: "salarie", age: 40, regimeSocial: "seul" },
      { label: "TNS / Indépendant 35 ans", beneficiaries: "tns", age: 35, regimeSocial: "marie" },
      { label: "Dirigeant 45 ans", beneficiaries: "dirigeant", age: 45, regimeSocial: "marie-enfants" },
    ],
    note: "Tarifs simulés à titre indicatif, confirmés par un conseiller avant toute souscription. Questionnaire de santé peut être requis.",
  },
  guarantees: {
    title: "Quelles garanties inclure dans son contrat de prévoyance ?",
    intro:
      "Une prévoyance individuelle couvre quatre grands risques : décès, incapacité temporaire, invalidité permanente et hospitalisation.",
    examples: {
      deces: "Capital décès & PTIA versé aux bénéficiaires désignés",
      itt: "Maintien de revenus pendant un arrêt de travail (franchise 15 jours minimum)",
      invalidite: "Rente mensuelle en cas d'invalidité permanente partielle ou totale (IPP/IPT)",
      ijh: "Indemnité journalière hospitalière (IJH) dès le 1er jour d'hospitalisation",
    },
    note: "Le régime social de base couvre peu les indépendants et les TNS. Une prévoyance complémentaire est fortement recommandée.",
  },
  profiles: {
    title: "Quelle prévoyance selon votre situation ?",
    intro: "Le niveau de protection recommandé varie selon votre statut, votre situation familiale et vos charges.",
    items: [
      {
        icon: Briefcase,
        title: "Salarié du privé",
        text: "Votre employeur peut vous couvrir partiellement (Art. 83). Vérifiez les lacunes de votre prévoyance collective avant de souscrire.",
        beneficiaries: "salarie",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: Briefcase,
        title: "Indépendant / TNS",
        text: "En tant que TNS, vous avez peu de couverture sociale en cas d'arrêt. Une prévoyance robuste avec IJH courte est indispensable.",
        beneficiaries: "tns",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: UserRound,
        title: "Parent avec enfants",
        text: "Un capital décès élevé et une rente éducation garantissent l'avenir de vos enfants en cas de disparition.",
        beneficiaries: "salarie",
        cta: "Comparer ma prévoyance",
      },
      {
        icon: Shield,
        title: "Dirigeant de société",
        text: "Statut SAS/SARL ? Les dirigeants assimilés salariés ou TNS ont des besoins spécifiques : votre conseiller vous guide.",
        beneficiaries: "dirigeant",
        cta: "Comparer ma prévoyance",
      },
    ],
  },
  steps: makeSteps(
    "Votre statut : salarié, indépendant TNS, dirigeant ou retraité.",
    "Votre âge, situation familiale et garanties souhaitées (décès, ITT, invalidité).",
  ),
  sections: [
    {
      title: "Prévoyance salarié vs TNS : quelles différences ?",
      paragraphs: [
        "Un salarié bénéficie généralement d'une prévoyance collective imposée par la convention collective ou l'employeur (90 jours de maintien de salaire minimum). Un TNS ou indépendant est beaucoup moins couvert par le régime social : ses indemnités journalières sont faibles et ne démarrent qu'après un long délai.",
        "Une prévoyance individuelle complémentaire est donc indispensable pour les TNS.",
      ],
    },
    {
      title: "Avantage fiscal des contrats Madelin",
      paragraphs: [
        "Les travailleurs non salariés (TNS) peuvent déduire les cotisations prévoyance de leur revenu imposable via un contrat Madelin, dans les limites fixées par l'article 154 bis du CGI. Votre conseiller Safe Courtage vous indique le plafond déductible selon votre situation.",
      ],
    },
  ],
  faq: [
    {
      q: "La prévoyance individuelle est-elle obligatoire ?",
      a: [
        "Non, elle est facultative pour un salarié. Elle est fortement recommandée pour les TNS, indépendants et dirigeants qui bénéficient de peu de protection sociale en cas d'arrêt de travail ou de décès.",
      ],
    },
    {
      q: "Quelle est la différence entre prévoyance et assurance vie ?",
      a: [
        "La prévoyance couvre des risques à court et moyen terme (arrêt de travail, invalidité, décès prématuré) et verse des indemnités ou un capital. L'assurance vie est principalement un placement d'épargne à long terme.",
      ],
    },
    {
      q: "Peut-on cumuler prévoyance individuelle et prévoyance collective ?",
      a: [
        "Oui. Une prévoyance individuelle complémentaire peut combler les lacunes du contrat collectif de votre entreprise (ITT plus courte, capital décès insuffisant, rente invalidité absente). Votre conseiller analyse votre contrat existant avant de vous proposer un complément.",
      ],
    },
    {
      q: "Y a-t-il un questionnaire de santé pour la prévoyance ?",
      a: [
        "Oui, pour la plupart des contrats de prévoyance individuelle. Le questionnaire est simplifié pour les jeunes ou les faibles capitaux, et approfondi pour les garanties élevées. Des exclusions de garantie temporaires ou permanentes peuvent être appliquées selon votre état de santé.",
      ],
    },
  ],
  finalCta: {
    title: "Protégez vos revenus et votre famille.",
    text: "Comparez nos formules de prévoyance en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les prévoyances",
}
