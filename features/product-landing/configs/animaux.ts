import { Clock, Headset, Heart, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const animauxLanding: LandingConfig = {
  productType: "animaux",
  breadcrumb: "Assurance animaux",
  meta: {
    title: "Assurance chien chat : comparez au meilleur prix | Safe Courtage",
    description:
      "Comparez 3 formules d'assurance animaux pour chien et chat : accidents, maladies, prévention et responsabilité civile. Devis gratuit, sans engagement.",
  },
  hero: {
    titleStart: "Assurance animaux :",
    titleAccent: "protégez votre compagnon au meilleur prix",
    bullets: ["Chirurgie, maladies, vaccins : votre animal couvert", "Devis personnalisé en 2 minutes"],
    pickerLabel: "Mon animal",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules adaptées à votre animal." },
    { icon: PiggyBank, title: "Dès 10 €/mois", text: "pour couvrir les accidents et urgences vétérinaires." },
    { icon: Headset, title: "Conseiller dédié", text: "pour choisir la bonne formule selon la race et l'âge." },
  ],
  prices: {
    title: "Combien coûte une assurance pour son animal en 2025 ?",
    intro:
      "Le tarif dépend de l'espèce, de la race, de l'âge de l'animal et du niveau de couverture. Voici des tarifs indicatifs pour un chien adulte.",
    rowHeader: "Animal",
    reference: { beneficiaries: "chien", regimeSocial: "jeune", age: 32 },
    rows: [
      { label: "Chiot / Chaton (< 1 an)", beneficiaries: "chien", regimeSocial: "bebe", age: 28 },
      { label: "Chien adulte (1-5 ans)", beneficiaries: "chien", regimeSocial: "jeune", age: 32 },
      { label: "Chat adulte (1-5 ans)", beneficiaries: "chat", regimeSocial: "jeune", age: 32 },
      { label: "Chien senior (> 8 ans)", beneficiaries: "chien", regimeSocial: "senior", age: 50 },
    ],
    note: "Tarifs simulés à titre indicatif selon l'âge du maître. L'âge et la race de l'animal affinent le tarif final.",
  },
  guarantees: {
    title: "Que couvre une assurance pour animaux ?",
    intro: "Une assurance animaux peut couvrir quatre niveaux de dépenses vétérinaires, selon la formule choisie.",
    examples: {
      accidents: "Fractures, intoxications, blessures accidentelles et urgences vétérinaires 24h/24",
      maladies: "Consultations, examens, chirurgie, hospitalisation, médecine spécialisée",
      prevention: "Vaccins, vermifuges, antiparasitaires, stérilisation (selon formule)",
      rcAnimal: "Responsabilité civile si votre animal cause des dommages à autrui",
    },
    note: "La responsabilité civile chien est souvent incluse dans votre assurance habitation — vérifiez avant de souscrire.",
  },
  profiles: {
    title: "Quelle assurance selon votre animal ?",
    intro: "Chaque animal a ses risques propres. Voici nos repères pour choisir la bonne formule.",
    items: [
      {
        icon: Heart,
        title: "Chiot ou chaton",
        text: "Les jeunes animaux ont besoin de vaccins et de premières consultations : une formule prévention est idéale dès 2 mois.",
        beneficiaries: "chien",
        cta: "Assurer mon animal",
      },
      {
        icon: Heart,
        title: "Chien ou chat adulte",
        text: "Un accident ou une maladie peut coûter 1 500 à 5 000 € : une formule accidents + maladies est le meilleur investissement.",
        beneficiaries: "chien",
        cta: "Assurer mon animal",
      },
      {
        icon: UserRound,
        title: "Animal senior",
        text: "Les frais vétérinaires augmentent fortement après 8-10 ans. Anticipez en souscrivant avant l'apparition de maladies.",
        beneficiaries: "chien",
        cta: "Assurer mon animal",
      },
      {
        icon: Shield,
        title: "Chien catégorisé",
        text: "Rottweiler, Staffordshire, etc. : votre chien doit avoir une RC obligatoire. Une assurance intégrée simplifie la gestion.",
        beneficiaries: "chien-categorie",
        cta: "Assurer mon chien",
      },
    ],
  },
  steps: makeSteps(
    "Espèce et profil : chien, chat, chien catégorisé ou NAC.",
    "Âge de l'animal, race (si connue) et niveau de couverture souhaité.",
  ),
  sections: [
    {
      title: "Une opération peut coûter plus de 2 000 € chez le vétérinaire",
      paragraphs: [
        "Une rupture des ligaments croisés chez le chien coûte entre 1 500 et 3 500 € selon la technique chirurgicale. Une dialyse rénale ou un traitement pour cancer peut dépasser 4 000 €.",
        "Sans assurance, 70 % des propriétaires avouent avoir renoncé à des soins pour des raisons financières.",
      ],
    },
    {
      title: "Choisir la bonne franchise",
      paragraphs: [
        "Les contrats d'assurance animaux proposent généralement une franchise absolue (montant restant à votre charge, ex. 100 €) ou relative (pourcentage, ex. 20 % de la facture). Une franchise plus haute réduit la cotisation mensuelle mais augmente votre reste à charge.",
      ],
    },
  ],
  faq: [
    {
      q: "À partir de quel âge peut-on assurer son animal ?",
      a: [
        "La plupart des assureurs acceptent les animaux dès l'âge de 2 mois. Les contrats intègrent souvent un délai de carence de 15 à 30 jours après la souscription, sauf pour les accidents.",
      ],
    },
    {
      q: "L'assurance animaux couvre-t-elle les maladies héréditaires ?",
      a: [
        "Cela dépend de la formule et de l'assureur. Les maladies congénitales et héréditaires sont souvent exclues dans les contrats de base. Certains contrats premium les couvrent partiellement.",
      ],
    },
    {
      q: "Peut-on assurer un chien catégorisé de 1ère ou 2ème catégorie ?",
      a: [
        "Oui, mais les options sont plus limitées et la prime plus élevée. Les assureurs exigent en général la présentation du certificat de vaccination antirabique à jour, l'évaluation comportementale et la déclaration en mairie.",
      ],
    },
    {
      q: "L'assurance habitation couvre-t-elle les dégâts causés par mon animal ?",
      a: [
        "Oui, dans la plupart des contrats MRH : la responsabilité civile vie privée inclut les dommages causés par votre animal à des tiers. Vérifiez les exclusions et les plafonds dans vos conditions générales.",
      ],
    },
  ],
  finalCta: {
    title: "Protégez votre compagnon sans vous ruiner.",
    text: "Comparez nos formules animaux en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances animaux",
}
