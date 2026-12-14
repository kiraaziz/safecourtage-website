import { Briefcase, Clock, Headset, PiggyBank, Scale, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const juridiqueLanding: LandingConfig = {
  productType: "rcpro",
  breadcrumb: "Protection juridique",
  meta: {
    title: "Protection juridique : comparez au meilleur prix | Safe Courtage",
    description:
      "Comparez 3 formules de protection juridique : litiges locatifs, travail, consommation et voisinage. Prise en charge des honoraires d'avocat. Devis gratuit.",
  },
  hero: {
    titleStart: "Protection juridique :",
    titleAccent: "défendez vos droits sans vous ruiner",
    bullets: ["Honoraires d'avocat et frais de justice pris en charge", "Litiges locatifs, travail, consommation et voisinage"],
    pickerLabel: "Mon profil",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules de protection juridique." },
    { icon: PiggyBank, title: "Dès 8 €/mois", text: "pour être couvert sur les litiges de la vie quotidienne." },
    { icon: Headset, title: "Juriste dédié", text: "pour analyser votre litige et décider de la marche à suivre." },
  ],
  prices: {
    title: "Combien coûte une protection juridique en 2025 ?",
    intro:
      "Le tarif d'une PJ varie selon le périmètre couvert (vie privée, activité professionnelle, immobilier). Voici des tarifs indicatifs pour un particulier.",
    rowHeader: "Profil",
    reference: { beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 35 },
    rows: [
      { label: "Particulier salarié", beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 30 },
      { label: "Propriétaire bailleur", beneficiaries: "commerce", regimeSocial: "eurl-sasu", age: 45 },
      { label: "Chef d'entreprise", beneficiaries: "batiment", regimeSocial: "sarl-sas", age: 40 },
      { label: "Profession libérale", beneficiaries: "sante", regimeSocial: "profession-liberale", age: 38 },
    ],
    note: "Tarifs indicatifs, confirmés par un conseiller selon le périmètre exact souhaité.",
  },
  guarantees: {
    title: "Que couvre une protection juridique ?",
    intro:
      "Une PJ prend en charge les frais de défense et de recours lors d'un litige : honoraires d'avocat, frais d'huissier, expertise judiciaire.",
    examples: {
      responsabiliteCivile: "Litiges de consommation, dommages corporels et matériels subis",
      defenseJuridique: "Honoraires d'avocat, frais d'huissier, expertise judiciaire",
      dommagesMateriels: "Litiges immobiliers (bail, travaux, voisinage, copropriété)",
      perteExploitation: "Litiges professionnels : contrats, impayés, droit du travail",
    },
    note: "La PJ incluse dans votre assurance habitation ou auto couvre uniquement certains domaines : vérifiez avant de souscrire une PJ autonome.",
  },
  profiles: {
    title: "Quelle PJ selon votre situation ?",
    intro: "La protection juridique est utile à tous, mais certains profils ont des besoins spécifiques.",
    items: [
      {
        icon: UserRound,
        title: "Particulier locataire",
        text: "Litiges avec le propriétaire, dommages causés par un voisin, litige de consommation : une PJ vie privée suffit.",
        beneficiaries: "conseil",
        cta: "Comparer la PJ",
      },
      {
        icon: UserRound,
        title: "Propriétaire bailleur",
        text: "Loyer impayé, dégradations ou expulsion locative : une PJ bailleur protège votre patrimoine immobilier.",
        beneficiaries: "commerce",
        cta: "Comparer la PJ",
      },
      {
        icon: Briefcase,
        title: "Chef d'entreprise",
        text: "Litiges commerciaux, contentieux prud'homal, recouvrement : une PJ professionnelle est indispensable.",
        beneficiaries: "batiment",
        cta: "Comparer la PJ",
      },
      {
        icon: Scale,
        title: "Profession libérale",
        text: "Litiges avec un patient, un client ou un fournisseur : votre PJ peut être distincte de votre RC professionnelle.",
        beneficiaries: "sante",
        cta: "Comparer la PJ",
      },
    ],
  },
  steps: makeSteps(
    "Votre profil : particulier, bailleur, chef d'entreprise ou profession libérale.",
    "Domaines à couvrir : vie privée, immobilier, travail ou litiges professionnels.",
  ),
  sections: [
    {
      title: "PJ autonome vs PJ incluse dans votre assurance",
      paragraphs: [
        "La plupart des contrats habitation et auto incluent une protection juridique partielle (souvent limitée aux sinistres couverts par le contrat). Une PJ autonome est plus complète : elle couvre litiges de travail, consommation, contrats, voisinage et droit de la famille, avec des plafonds de prise en charge plus élevés (50 000 à 150 000 €).",
      ],
    },
  ],
  faq: [
    {
      q: "La protection juridique oblige-t-elle à choisir un avocat désigné ?",
      a: [
        "Non. Depuis la directive européenne de 1987, vous êtes libre de choisir votre propre avocat. L'assureur peut vous proposer un avocat partenaire, mais il ne peut pas vous l'imposer.",
      ],
    },
    {
      q: "Y a-t-il un délai de carence pour la protection juridique ?",
      a: [
        "Oui, en général 2 à 3 mois pour les litiges de droit du travail et liés à l'habitation. Les litiges d'accident de la circulation sont souvent couverts dès la souscription.",
      ],
    },
    {
      q: "Quel est le plafond d'intervention d'une PJ ?",
      a: [
        "Les plafonds varient de 15 000 à 150 000 € selon les contrats. Pour des litiges complexes (prud'hommes, appel, cassation), un plafond élevé est préférable : votre conseiller compare les plafonds et les domaines couverts.",
      ],
    },
  ],
  finalCta: {
    title: "Défendez vos droits avec sérénité.",
    text: "Comparez nos formules de protection juridique en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les protections juridiques",
}
