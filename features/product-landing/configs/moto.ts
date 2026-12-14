import { Bike, Clock, Headset, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const motoLanding: LandingConfig = {
  productType: "moto",
  breadcrumb: "Assurance moto",
  meta: {
    title: "Comparateur assurance moto : devis gratuit en 2 minutes | Safe Courtage",
    description:
      "Comparez 3 formules d'assurance moto : du tiers au tous risques. Couvre moto, scooter et cyclomoteur. Tarif indicatif immédiat, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Assurance moto :",
    titleAccent: "du tiers au tous risques, comparez maintenant",
    bullets: ["Jusqu'à 281 € d'économies* par an", "Devis personnalisé en 2 minutes, sans engagement"],
    footnote: "* Économie indicative par rapport à un contrat non optimisé.",
    pickerLabel: "Mon deux-roues",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules selon votre véhicule et votre profil." },
    { icon: PiggyBank, title: "Jusqu'à 281 €*", text: "d'économies par an en changeant d'assurance moto." },
    { icon: Headset, title: "Conseiller spécialisé", text: "pour confirmer votre tarif et résilier l'ancien contrat." },
  ],
  prices: {
    title: "Combien coûte une assurance moto en 2025 ?",
    intro:
      "Le prix dépend du type de deux-roues, du profil conducteur et du niveau de garanties. Voici des tarifs indicatifs pour une moto standard.",
    rowHeader: "Profil conducteur",
    reference: { beneficiaries: "moto", regimeSocial: "experimente", age: 35 },
    rows: [
      { label: "Débutant (< 2 ans de permis)", regimeSocial: "debutant", age: 22 },
      { label: "Conducteur expérimenté", regimeSocial: "experimente", age: 35 },
      { label: "Bonus maximal (0,50)", regimeSocial: "bonus-max", age: 45 },
      { label: "Conducteur malussé", regimeSocial: "malusse", age: 30 },
    ],
    note: "Tarifs simulés à titre indicatif pour une moto de cylindrée standard, confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Quelles garanties choisir pour son assurance moto ?",
    intro:
      "La responsabilité civile est obligatoire pour tout deux-roues motorisé. Les garanties complémentaires protègent votre véhicule et vos équipements.",
    examples: {
      rc: "Obligatoire : dommages matériels et corporels causés aux tiers",
      volIncendie: "Vol, tentative de vol, incendie ou catastrophe naturelle",
      dommages: "Dommages à votre moto lors d'un accident responsable ou sans tiers identifié",
      equipements: "Casque, blouson, gants, bottes homologués jusqu'à 2 500 €",
    },
    note: "Les équipements de protection représentent en moyenne 600 à 1 500 € d'investissement : vérifiez qu'ils sont couverts.",
  },
  profiles: {
    title: "Quelle assurance moto selon votre profil ?",
    intro: "Le profil conducteur est le premier critère de tarification. Nos repères pour trouver la formule adaptée.",
    items: [
      {
        icon: Bike,
        title: "Jeune motard",
        text: "Permis A2 récent ? Une formule intermédiaire avec vol et incendie offre un bon compromis entre couverture et budget.",
        beneficiaries: "moto",
        cta: "Assurer ma moto",
      },
      {
        icon: Bike,
        title: "Motard expérimenté",
        text: "Quelques années de permis et un bonus stable : une formule étendue ou tous risques valorise votre véhicule.",
        beneficiaries: "moto",
        cta: "Assurer ma moto",
      },
      {
        icon: UserRound,
        title: "Bonus maximal",
        text: "Votre bonus à 0,50 est un actif précieux. Privilégiez un assureur qui le valorise et propose un bonus protégé.",
        beneficiaries: "moto",
        cta: "Assurer ma moto",
      },
      {
        icon: Shield,
        title: "Conducteur malussé",
        text: "Un malus ne condamne pas à payer trop cher. Certains assureurs spécialisés proposent des contrats compétitifs.",
        beneficiaries: "moto",
        cta: "Assurer ma moto",
      },
    ],
  },
  steps: makeSteps(
    "Type de deux-roues : moto, scooter 125, scooter > 125 ou cyclomoteur.",
    "Profil conducteur, année de naissance, code postal et garanties souhaitées.",
  ),
  sections: [
    {
      title: "Moto, scooter et cyclomoteur : quelles différences d'assurance ?",
      paragraphs: [
        "Une moto > 125 cc nécessite le permis A et est soumise aux mêmes règles qu'un véhicule léger. Un scooter 125 cc est accessible avec le permis B + formation obligatoire, et son tarif d'assurance est généralement plus bas.",
        "Le cyclomoteur 50 cc est assurable sans permis mais doit obligatoirement être couvert en RC.",
      ],
    },
    {
      title: "Résiliation de votre ancienne assurance moto",
      paragraphs: [
        "Depuis la loi Hamon (2015), vous pouvez résilier votre assurance moto à tout moment après la première année de contrat. Votre conseiller Safe Courtage envoie la lettre de résiliation pour vous, sans frais.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance moto est-elle obligatoire en France ?",
      a: [
        "Oui. Tout véhicule terrestre à moteur doit être couvert au minimum par la responsabilité civile (RC), même s'il est garé dans un garage. Rouler sans assurance est un délit passible d'une amende de 3 750 € et de la confiscation du véhicule.",
      ],
    },
    {
      q: "Peut-on assurer une moto en hiver quand on ne roule pas ?",
      a: [
        "Certains assureurs proposent des contrats avec suspension hivernale : vous ne payez pas les garanties dommages pendant la période d'arrêt tout en conservant la RC obligatoire. Votre conseiller vérifie les conditions de suspension.",
      ],
    },
    {
      q: "Le permis A2 permet-il de conduire toutes les motos ?",
      a: [
        "Non. Le permis A2 est limité aux motos dont la puissance ne dépasse pas 35 kW (47,5 ch) et le rapport poids/puissance est inférieur à 0,2 kW/kg. Après 2 ans, une formation de 7 h permet de passer au permis A sans examen.",
      ],
    },
    {
      q: "Mes équipements moto sont-ils couverts en cas d'accident ?",
      a: [
        "Uniquement si votre contrat inclut la garantie équipements conducteur. Elle prend en charge le casque homologué, le blouson, les gants CE et les bottes pour un montant plafonné (souvent 1 500 à 2 500 €). Certains contrats exigent de conserver les justificatifs d'achat.",
      ],
    },
  ],
  finalCta: {
    title: "Roulez couvert au meilleur prix.",
    text: "Comparez nos formules moto en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances moto",
}
