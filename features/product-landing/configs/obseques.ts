import { Clock, Headset, Heart, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const obsequesLanding: LandingConfig = {
  productType: "sante",
  breadcrumb: "Assurance obsèques",
  meta: {
    title: "Assurance obsèques : prévoyez et protégez vos proches | Safe Courtage",
    description:
      "Souscrivez une assurance obsèques pour financer votre enterrement et protéger vos proches. Capital garanti, prestations personnalisées. Devis gratuit.",
  },
  hero: {
    titleStart: "Assurance obsèques :",
    titleAccent: "protégez vos proches d'une charge imprévue",
    bullets: ["Capital garanti versé le jour des obsèques", "Organisez vos funérailles selon vos souhaits"],
    pickerLabel: "Je compare pour",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour estimer le coût des obsèques et choisir la bonne couverture." },
    { icon: PiggyBank, title: "Dès 15 €/mois", text: "pour un capital obsèques garanti de 3 000 à 10 000 €." },
    { icon: Headset, title: "Conseiller spécialisé", text: "pour organiser vos obsèques selon vos souhaits et convictions." },
  ],
  prices: {
    title: "Combien coûte une assurance obsèques en 2025 ?",
    intro:
      "Le tarif dépend principalement de l'âge à la souscription et du capital souhaité. Plus tôt vous souscrivez, plus les cotisations sont basses.",
    rowHeader: "Âge à la souscription",
    reference: { beneficiaries: "moi", regimeSocial: "retraite", age: 65 },
    rows: [50, 60, 65, 70, 75].map((age) => ({ label: `${age} ans`, age, regimeSocial: "retraite" })),
    note: "Tarifs indicatifs pour un capital de 5 000 €. Pas de questionnaire médical jusqu'à 75 ans pour certains contrats.",
  },
  guarantees: {
    title: "Que couvre une assurance obsèques ?",
    intro:
      "Une assurance obsèques verse un capital ou des prestations funéraires au moment du décès, pour financer les funérailles et soulager les proches.",
    examples: {
      soinsCourants: "Capital garanti versé à la famille ou à une entreprise de pompes funèbres désignée",
      hospitalisation: "Organisation des obsèques selon vos souhaits consignés dans le contrat",
      optique: "Transport du corps, cercueil, inhumation ou crémation, cérémonie",
      dentaire: "Rapatriement du corps en cas de décès à l'étranger (option)",
    },
    note: "Le coût moyen des obsèques en France est de 3 500 à 5 500 € selon les régions et les prestations choisies.",
  },
  profiles: {
    title: "Quelle assurance obsèques selon votre situation ?",
    intro: "L'assurance obsèques s'adresse à toutes les personnes souhaitant préparer leurs funérailles et préserver leurs proches.",
    items: [
      {
        icon: UserRound,
        title: "Senior prévoyant",
        text: "Anticiper à 55-65 ans : les cotisations sont plus basses et le contrat est plus facilement assurable.",
        beneficiaries: "moi",
        cta: "Comparer l'assurance obsèques",
      },
      {
        icon: UserRound,
        title: "Retraité",
        text: "Organisez vos obsèques selon vos convictions et soulagez vos enfants d'une décision difficile.",
        beneficiaries: "moi",
        cta: "Comparer l'assurance obsèques",
      },
      {
        icon: Heart,
        title: "Protection du conjoint",
        text: "Protégez votre époux(se) de la charge financière et des démarches administratives au moment du décès.",
        beneficiaries: "couple",
        cta: "Comparer l'assurance obsèques",
      },
      {
        icon: Shield,
        title: "Famille avec peu d'épargne",
        text: "Un capital obsèques garanti évite à vos héritiers de devoir avancer des fonds en urgence lors d'un décès.",
        beneficiaries: "moi",
        cta: "Comparer l'assurance obsèques",
      },
    ],
  },
  steps: makeSteps(
    "Pour vous seul ou vous et votre conjoint(e).",
    "Votre âge, type d'obsèques souhaité et capital cible.",
  ),
  sections: [
    {
      title: "Contrat en capital vs contrat en prestations",
      paragraphs: [
        "Un contrat en capital verse une somme fixe à votre famille, qui organise les obsèques librement. Un contrat en prestations confie l'organisation à une société funéraire partenaire qui exécute vos volontés.",
        "Le contrat en prestations garantit que vos souhaits seront respectés, mais vous lie à un prestataire précis.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance obsèques est-elle différente de l'assurance vie ?",
      a: [
        "Oui. L'assurance obsèques est spécialement conçue pour financer les funérailles : le capital ou les prestations sont versés rapidement (sous 48 h) pour couvrir les frais immédiats. L'assurance vie est un placement d'épargne dont le déblocage peut prendre plusieurs semaines.",
      ],
    },
    {
      q: "Y a-t-il un questionnaire médical pour l'assurance obsèques ?",
      a: [
        "La plupart des contrats obsèques n'exigent pas de questionnaire médical, jusqu'à l'âge de 75 à 80 ans selon les assureurs. Certains contrats appliquent une franchise d'un à deux ans en cas de décès naturel lors des premières années.",
      ],
    },
    {
      q: "Peut-on résilier une assurance obsèques ?",
      a: [
        "Oui, à tout moment. En cas de résiliation, le capital constitué est généralement restitué sous forme de valeur de rachat. Votre conseiller vérifie les conditions de rachat de votre contrat avant toute décision.",
      ],
    },
  ],
  finalCta: {
    title: "Organisez vos obsèques selon vos souhaits.",
    text: "Simulez votre assurance obsèques en 2 minutes avec un conseiller Safe Courtage.",
  },
  ctaLabel: "Simuler mon assurance obsèques",
}
