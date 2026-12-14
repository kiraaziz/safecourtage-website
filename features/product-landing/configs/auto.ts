import { Car, CarFront, Clock, Gauge, Headset, Truck, Zap } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const autoLanding: LandingConfig = {
  productType: "auto",
  breadcrumb: "Assurance auto",
  meta: {
    title: "Comparateur assurance auto : devis gratuit en 2 minutes | Safe Courtage",
    description:
      "Comparez 3 formules d'assurance auto, du tiers au tous risques, adaptées à votre véhicule et à votre profil de conducteur. Gratuit, sans engagement, avec un conseiller dédié.",
  },
  hero: {
    titleStart: "Assurance auto :",
    titleAccent: "trouvez la bonne formule au juste prix",
    bullets: ["Du tiers au tous risques : 3 formules comparées", "Votre tarif indicatif en 2 minutes, sans engagement"],
    pickerLabel: "Mon véhicule",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules selon votre véhicule et votre profil." },
    { icon: Gauge, title: "Tous profils", text: "jeune conducteur, bonus maximal ou conducteur malussé." },
    { icon: Headset, title: "Un conseiller dédié", text: "pour confirmer votre tarif et résilier votre ancien contrat." },
  ],
  prices: {
    title: "Combien coûte une assurance auto selon votre profil ?",
    intro:
      "Le tarif dépend avant tout de votre profil de conducteur et de votre véhicule. Voici des tarifs mensuels indicatifs pour une citadine, avec un niveau de garanties standard.",
    rowHeader: "Profil",
    reference: { beneficiaries: "citadine", regimeSocial: "experimente", age: 40 },
    rows: [
      { label: "Jeune conducteur", regimeSocial: "jeune-conducteur", age: 21 },
      { label: "Conducteur expérimenté", regimeSocial: "experimente" },
      { label: "Bonus maximal", regimeSocial: "bonus-max", age: 50 },
      { label: "Conducteur malussé", regimeSocial: "malusse" },
    ],
    note: "Tarifs simulés à titre indicatif pour une citadine (hors zone à tarif majoré), confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Quelles garanties choisir pour son assurance auto ?",
    intro:
      "La responsabilité civile est obligatoire pour tout véhicule en circulation. Les autres garanties protègent votre propre véhicule : c'est leur niveau qui fait la différence entre une formule au tiers et une formule tous risques.",
    examples: {
      responsabiliteCivile: "Obligatoire : dommages matériels et corporels causés à autrui",
      volIncendie: "Vol ou tentative de vol, incendie, explosion",
      brisDeGlace: "Pare-brise, vitres latérales, lunette arrière, optiques de phares",
      assistance: "Remorquage, dépannage, véhicule de remplacement, rapatriement",
    },
  },
  profiles: {
    title: "Quelle assurance auto selon votre véhicule ?",
    intro: "La valeur et l'usage du véhicule guident le choix de la formule. Nos repères pour ne pas sur-assurer ni sous-assurer.",
    items: [
      {
        icon: CarFront,
        title: "Citadine",
        text: "Pour un véhicule de quelques années, une formule au tiers étendue au vol, à l'incendie et au bris de glace est souvent le bon compromis.",
        beneficiaries: "citadine",
        cta: "Assurer ma citadine",
      },
      {
        icon: Car,
        title: "Berline / SUV",
        text: "Pour un véhicule récent ou financé à crédit, le tous risques protège votre investissement, même en cas d'accident responsable.",
        beneficiaries: "berline",
        cta: "Assurer ma berline",
      },
      {
        icon: Truck,
        title: "Utilitaire",
        text: "Vérifiez la couverture du contenu transporté et l'assistance 0 km : une panne immobilise aussi votre activité.",
        beneficiaries: "utilitaire",
        cta: "Assurer mon utilitaire",
      },
      {
        icon: Zap,
        title: "Électrique / Hybride",
        text: "Les véhicules électriques et hybrides peuvent bénéficier de garanties spécifiques pour la batterie et la borne de recharge.",
        beneficiaries: "electrique",
        cta: "Assurer mon véhicule électrique",
      },
    ],
  },
  steps: makeSteps(
    "Citadine, berline, utilitaire ou électrique.",
    "Année de naissance, profil de conducteur, code postal et garanties souhaitées.",
  ),
  sections: [
    {
      title: "Safe Courtage, votre courtier en assurance auto",
      paragraphs: [
        "En tant que courtier indépendant, Safe Courtage compare pour vous les formules de ses partenaires assureurs afin de trouver la couverture la mieux adaptée à votre véhicule, à votre usage et à votre budget.",
        "Un conseiller dédié vous accompagne de la comparaison jusqu'à la signature du contrat, et peut se charger de la résiliation de votre ancienne assurance.",
      ],
    },
    {
      title: "Tiers, intermédiaire ou tous risques : comment choisir ?",
      paragraphs: [
        "La formule au tiers couvre uniquement la responsabilité civile, obligatoire : les dommages que vous causez à autrui. C'est la formule la plus économique, adaptée aux véhicules anciens ou de faible valeur.",
        "La formule intermédiaire (ou tiers étendu) ajoute la protection de votre véhicule contre le vol, l'incendie et le bris de glace. Elle convient à la plupart des véhicules de quelques années.",
        "La formule tous risques indemnise aussi les dommages subis par votre véhicule lorsque vous êtes responsable d'un accident ou que le tiers n'est pas identifié. Elle est recommandée pour un véhicule récent, de valeur ou financé à crédit.",
      ],
    },
    {
      title: "Bonus-malus : ce qui fait varier votre prime",
      paragraphs: [
        "Votre prime dépend du coefficient de réduction-majoration, appelé bonus-malus. Il démarre à 1 et diminue de 5 % chaque année sans accident responsable, jusqu'au bonus maximal de 0,50 au bout de 13 ans.",
        "À l'inverse, chaque accident responsable majore le coefficient de 25 % (12,5 % en cas de responsabilité partagée). Un accident dont vous n'êtes pas responsable n'a aucun effet sur votre bonus.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance auto est-elle obligatoire ?",
      a: [
        "Oui. Tout véhicule terrestre à moteur, même s'il ne roule pas, doit être couvert au minimum par une assurance responsabilité civile. Rouler sans assurance expose à une amende pouvant atteindre 3 750 €, ainsi qu'à des peines complémentaires.",
      ],
    },
    {
      q: "Quelle est la différence entre une assurance au tiers et tous risques ?",
      a: [
        "L'assurance au tiers ne couvre que les dommages causés à autrui. La formule tous risques couvre en plus les dommages subis par votre propre véhicule, y compris lorsque vous êtes responsable de l'accident.",
      ],
    },
    {
      q: "Peut-on changer d'assurance auto à tout moment ?",
      a: [
        "Après un an de contrat, la loi Hamon vous permet de résilier votre assurance auto à tout moment, sans frais ni justification. La résiliation prend effet un mois après la réception de la demande par l'assureur, et votre nouvel assureur peut se charger des démarches.",
      ],
    },
    {
      q: "Pourquoi l'assurance coûte-t-elle plus cher pour un jeune conducteur ?",
      a: [
        "Un conducteur ayant moins de trois ans de permis peut se voir appliquer une surprime, plafonnée à 100 % la première année, puis 50 % et 25 % les années suivantes en l'absence d'accident responsable. Ces plafonds sont réduits de moitié après un apprentissage anticipé de la conduite.",
      ],
    },
    {
      q: "Comment fonctionne le bonus-malus ?",
      a: [
        "Chaque année sans accident responsable, votre coefficient baisse de 5 %, jusqu'à 0,50. Chaque accident responsable l'augmente de 25 %. Après deux années consécutives sans sinistre responsable, un conducteur malussé retrouve le coefficient de 1.",
      ],
    },
    {
      q: "Quels documents faut-il pour souscrire une assurance auto ?",
      a: [
        "Il vous faut généralement votre permis de conduire, la carte grise du véhicule et votre relevé d'information, qui retrace votre historique d'assurance et votre bonus-malus sur les dernières années.",
      ],
    },
  ],
  finalCta: { title: "Prêt à mieux assurer votre véhicule ?", text: "Comparez nos formules en 2 minutes, gratuitement et sans engagement." },
  ctaLabel: "Comparer les assurances auto",
}
