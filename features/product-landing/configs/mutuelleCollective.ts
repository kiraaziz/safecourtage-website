import { Briefcase, Clock, Headset, PiggyBank, Shield, UsersRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const mutuelleCollectiveLanding: LandingConfig = {
  productType: "rcpro",
  breadcrumb: "Mutuelle collective entreprise",
  meta: {
    title: "Mutuelle collective entreprise : devis gratuit | Safe Courtage",
    description:
      "Mettez en place la mutuelle obligatoire de votre entreprise ou optimisez votre contrat collectif existant. Tarifs de groupe, prise en charge employeur. Devis gratuit.",
  },
  hero: {
    titleStart: "Mutuelle collective :",
    titleAccent: "une couverture santé pour toute votre équipe",
    bullets: ["Obligatoire pour tous les salariés depuis 2016 (ANI)", "Économies grâce aux tarifs de groupe"],
    pickerLabel: "Mon entreprise",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour estimer le coût de votre mutuelle collective selon l'effectif." },
    { icon: PiggyBank, title: "50 % minimum", text: "pris en charge par l'employeur sur le contrat de base." },
    { icon: Headset, title: "Expert entreprise", text: "pour comparer les options et optimiser la prise en charge." },
  ],
  prices: {
    title: "Combien coûte une mutuelle collective en 2025 ?",
    intro:
      "Le tarif global dépend de l'effectif, de l'âge moyen des salariés, du secteur et du niveau de garanties.",
    rowHeader: "Taille de l'entreprise",
    reference: { beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 35 },
    rows: [
      { label: "TPE (1-5 salariés)", beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 32 },
      { label: "PME (6-20 salariés)", beneficiaries: "commerce", regimeSocial: "eurl-sasu", age: 35 },
      { label: "PME (21-50 salariés)", beneficiaries: "batiment", regimeSocial: "sarl-sas", age: 38 },
      { label: "ETI (50+ salariés)", beneficiaries: "sante", regimeSocial: "profession-liberale", age: 40 },
    ],
    note: "Tarifs par salarié par mois, à titre indicatif. L'employeur doit prendre en charge au minimum 50 % de la cotisation du contrat de base.",
  },
  guarantees: {
    title: "Que doit couvrir une mutuelle collective ?",
    intro:
      "Le socle obligatoire (ANI) définit les garanties minimales. Les entreprises peuvent aller au-delà pour fidéliser leurs équipes.",
    examples: {
      responsabiliteCivile: "Ticket modérateur 100 % remboursé sur soins courants (médecin, pharmacie)",
      defenseJuridique: "Forfait hospitalisation : participation aux frais de chambre particulière",
      dommagesMateriels: "Optique : remboursement min. 100 € montures + 50 € verres simples",
      perteExploitation: "Dentaire : 125 % BR sur prothèses et soins non remboursés par la Sécu",
    },
    note: "Le contrat responsable ouvre droit à l'exonération de cotisations sociales patronales et aux avantages fiscaux.",
  },
  profiles: {
    title: "Quelle mutuelle collective selon votre entreprise ?",
    intro: "La bonne mutuelle collective dépend de la taille, du secteur et des besoins des salariés.",
    items: [
      {
        icon: UsersRound,
        title: "TPE / Auto-entrepreneur",
        text: "Dès le 1er salarié, la mutuelle est obligatoire. Des solutions simples et économiques existent pour les très petites structures.",
        beneficiaries: "conseil",
        cta: "Comparer la mutuelle collective",
      },
      {
        icon: UsersRound,
        title: "PME en croissance",
        text: "Une bonne mutuelle est un atout de recrutement. Optez pour des garanties optique et dentaire renforcées pour fidéliser vos équipes.",
        beneficiaries: "commerce",
        cta: "Comparer la mutuelle collective",
      },
      {
        icon: Briefcase,
        title: "Secteur BTP / Manuel",
        text: "Les accords de branche du BTP imposent un niveau de garanties spécifique. Vérifiez la conformité avec votre convention collective.",
        beneficiaries: "batiment",
        cta: "Comparer la mutuelle collective",
      },
      {
        icon: Shield,
        title: "Profession de santé",
        text: "Infirmiers, médecins libéraux, cabinets de santé : des garanties renforcées sur le dentaire et l'optique correspondent aux besoins du secteur.",
        beneficiaries: "sante",
        cta: "Comparer la mutuelle collective",
      },
    ],
  },
  steps: makeSteps(
    "Taille de l'entreprise, secteur d'activité et convention collective applicable.",
    "Effectif moyen, âge des salariés et niveau de garanties cible.",
  ),
  sections: [
    {
      title: "L'ANI : pourquoi la mutuelle collective est-elle obligatoire ?",
      paragraphs: [
        "Depuis le 1er janvier 2016, la loi ANI impose à tout employeur du secteur privé de proposer une complémentaire santé collective à ses salariés, avec une participation minimale de 50 % de la cotisation.",
        "L'employeur bénéficie en retour d'une déduction fiscale et d'une exonération de cotisations sociales patronales.",
      ],
    },
  ],
  faq: [
    {
      q: "Un salarié peut-il refuser la mutuelle collective ?",
      a: [
        "Oui, dans certains cas légalement prévus : s'il est déjà couvert par la mutuelle de son conjoint, par la CMU-C, par une autre mutuelle collective ou s'il est à temps très partiel. L'employeur doit conserver les justificatifs de dispense.",
      ],
    },
    {
      q: "La mutuelle collective couvre-t-elle les ayants droit ?",
      a: [
        "L'extension aux ayants droit (conjoint, enfants) est optionnelle. Si elle est proposée, le salarié peut y adhérer mais l'employeur n'est pas obligé de contribuer. Les cotisations ayants droit sont déductibles du revenu imposable du salarié.",
      ],
    },
    {
      q: "Que se passe-t-il si un salarié quitte l'entreprise ?",
      a: [
        "Un salarié licencié bénéficie de la portabilité de la mutuelle collective pendant au maximum 12 mois, à titre gratuit, grâce au mécanisme prévu par l'ANI et financé par mutualisation.",
      ],
    },
  ],
  finalCta: {
    title: "Mettez en place la mutuelle idéale pour votre équipe.",
    text: "Obtenez un devis mutuelle collective en 2 minutes avec un conseiller Safe Courtage.",
  },
  ctaLabel: "Obtenir un devis mutuelle collective",
}
