import { Briefcase, Clock, Headset, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const ijhLanding: LandingConfig = {
  productType: "prevoyance",
  breadcrumb: "Assurance IJH",
  meta: {
    title: "Assurance IJH : indemnité journalière hospitalisation | Safe Courtage",
    description:
      "Comparez 3 formules d'assurance IJH : indemnité journalière en cas d'hospitalisation pour salarié, TNS et indépendant. Devis gratuit, sans engagement.",
  },
  hero: {
    titleStart: "Assurance IJH :",
    titleAccent: "une indemnité chaque jour d'hospitalisation",
    bullets: ["Jusqu'à 50 €/jour versés dès le 1er jour d'hospitalisation", "Pour salarié, TNS et indépendant"],
    pickerLabel: "Mon statut",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules d'indemnité journalière hospitalisation." },
    { icon: PiggyBank, title: "Dès 5 €/mois", text: "pour une indemnité de 15 €/jour d'hospitalisation." },
    { icon: Headset, title: "Conseiller dédié", text: "pour dimensionner l'IJH à votre charge réelle." },
  ],
  prices: {
    title: "Combien coûte une assurance IJH en 2025 ?",
    intro:
      "Le tarif de l'IJH dépend principalement de l'âge et du montant d'indemnité souhaitée (de 15 à 100 €/jour). Tarifs indicatifs pour un salarié.",
    rowHeader: "Profil",
    reference: { beneficiaries: "salarie", regimeSocial: "seul", age: 35 },
    rows: [
      { label: "Salarié 25 ans", beneficiaries: "salarie", age: 25, regimeSocial: "seul" },
      { label: "Salarié 35 ans", beneficiaries: "salarie", age: 35, regimeSocial: "marie" },
      { label: "TNS 40 ans", beneficiaries: "tns", age: 40, regimeSocial: "marie" },
      { label: "Salarié 50 ans", beneficiaries: "salarie", age: 50, regimeSocial: "marie-enfants" },
    ],
    note: "Tarifs simulés à titre indicatif. L'IJH est souvent intégrée dans un contrat prévoyance global.",
  },
  guarantees: {
    title: "Que couvre une assurance IJH ?",
    intro:
      "L'indemnité journalière hospitalisation (IJH) verse une somme fixe par jour d'hospitalisation, en complément des IJ de la Sécurité sociale.",
    examples: {
      ijh: "Somme fixe versée par jour d'hospitalisation médicale ou chirurgicale",
      itt: "Maintien de revenus pendant l'arrêt de travail post-hospitalisation",
      deces: "Capital décès en cas de décès suite à hospitalisation (option)",
      invalidite: "Rente invalidité si l'hospitalisation laisse des séquelles permanentes (option)",
    },
    note: "L'IJH se cumule avec les remboursements de la Sécurité sociale et de votre mutuelle santé.",
  },
  profiles: {
    title: "À qui s'adresse l'assurance IJH ?",
    intro: "L'IJH est utile à tous, mais indispensable pour les indépendants qui perdent du revenu pendant l'hospitalisation.",
    items: [
      {
        icon: UserRound,
        title: "Salarié",
        text: "Les frais de chambre particulière et de confort ne sont pas pris en charge par la Sécu. L'IJH les compense.",
        beneficiaries: "salarie",
        cta: "Comparer l'IJH",
      },
      {
        icon: Briefcase,
        title: "Indépendant / TNS",
        text: "Hospitalisé, vous ne percevez rien (ou très peu) du régime SSI. L'IJH maintient votre niveau de vie le temps de la convalescence.",
        beneficiaries: "tns",
        cta: "Comparer l'IJH",
      },
      {
        icon: Shield,
        title: "Profession à risque",
        text: "Artisan, ouvrier, profession libérale : l'IJH compense les pertes de revenus lors d'une immobilisation médicale.",
        beneficiaries: "tns",
        cta: "Comparer l'IJH",
      },
      {
        icon: UserRound,
        title: "Retraité",
        text: "Les hospitalisations sont plus fréquentes après 65 ans. Une IJH réduit le reste à charge sur les frais hôteliers.",
        beneficiaries: "retraite",
        cta: "Comparer l'IJH",
      },
    ],
  },
  steps: makeSteps(
    "Votre statut professionnel : salarié, TNS, indépendant ou retraité.",
    "Votre âge, situation familiale et montant d'indemnité journalière souhaité.",
  ),
  sections: [],
  faq: [
    {
      q: "Quelle est la différence entre IJH et IJ maladie de la Sécu ?",
      a: [
        "Les IJ de la Sécurité sociale remplacent 50 % du salaire brut journalier (plafonné). L'IJH est une somme complémentaire fixe versée par votre assureur, indépendamment de ce que verse la Sécu. Les deux se cumulent.",
      ],
    },
    {
      q: "L'IJH est-elle incluse dans la mutuelle santé ?",
      a: [
        "Certaines mutuelles santé intègrent une IJH optionnelle. Mais le montant est souvent limité (5 à 15 €/jour). Pour un complément significatif, un contrat prévoyance dédié est plus adapté.",
      ],
    },
    {
      q: "Combien de jours d'hospitalisation sont indemnisés ?",
      a: [
        "La durée varie selon les contrats : de 60 à 365 jours par an. La franchise (nombre de jours non indemnisés en début d'hospitalisation) est souvent de 0 à 3 jours selon la formule.",
      ],
    },
  ],
  finalCta: {
    title: "Couvrez vos frais d'hospitalisation.",
    text: "Comparez nos formules IJH en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances IJH",
}
