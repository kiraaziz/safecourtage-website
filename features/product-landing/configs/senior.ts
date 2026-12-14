import { Clock, Headset, PiggyBank, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const seniorLanding: LandingConfig = {
  productType: "sante",
  breadcrumb: "Mutuelle senior",
  meta: {
    title: "Mutuelle senior : comparez au meilleur prix après 60 ans | Safe Courtage",
    description:
      "Comparez 3 formules de mutuelle senior adaptées à vos besoins : hospitalisation renforcée, optique, dentaire, audition. Tarif indicatif immédiat, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Mutuelle senior :",
    titleAccent: "les meilleures garanties après 60 ans",
    bullets: ["Jusqu'à 400 € d'économies* par an", "Comparez en 2 minutes, sans engagement"],
    footnote: "* Montant indicatif selon le contrat actuel et le profil.",
    pickerLabel: "Je compare pour",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules senior adaptées à votre profil." },
    { icon: PiggyBank, title: "Jusqu'à 400 €*", text: "d'économies par an en changeant de mutuelle senior." },
    { icon: Headset, title: "Conseiller retraités", text: "spécialisé pour confirmer votre tarif et résilier." },
  ],
  prices: {
    title: "Quel est le prix d'une mutuelle senior en 2025 ?",
    intro:
      "Le tarif d'une mutuelle senior dépend principalement de l'âge et du niveau de garanties. Voici des tarifs indicatifs pour un retraité seul.",
    rowHeader: "Âge",
    reference: { beneficiaries: "moi", regimeSocial: "retraite", age: 65 },
    rows: [60, 65, 70, 75, 80].map((age) => ({ label: `${age} ans`, age, regimeSocial: "retraite" })),
    note: "Tarifs simulés à titre indicatif, confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Quelles garanties sont essentielles pour un senior ?",
    intro:
      "Après 60 ans, les dépenses de santé évoluent. Quatre postes concentrent l'essentiel des coûts à couvrir.",
    examples: {
      hospitalisation: "Chambre particulière, soins post-opératoires, dépassements d'honoraires",
      optique: "Montures, verres progressifs, lentilles, chirurgie réfractive",
      dentaire: "Prothèses, implants dentaires, parodontologie",
      audition: "Aides auditives numériques, réglage et entretien de l'appareillage",
    },
    note: "Le reste à charge sur les prothèses dentaires et auditives peut dépasser 500 € sans une bonne mutuelle senior.",
  },
  profiles: {
    title: "Quelle mutuelle choisir selon votre profil ?",
    intro: "Chaque retraité a des besoins différents. Voici nos repères pour choisir la formule adaptée.",
    items: [
      {
        icon: UserRound,
        title: "Retraité actif 60-70 ans",
        text: "Misez sur un bon niveau dentaire et optique ; l'hospitalisation en chambre particulière reste essentielle.",
        beneficiaries: "moi",
        cta: "Comparer ma mutuelle",
      },
      {
        icon: UserRound,
        title: "Senior 70-80 ans",
        text: "Renforcez l'audition et privilégiez un réseau de soins large pour accéder aux spécialistes partout en France.",
        beneficiaries: "moi",
        cta: "Comparer ma mutuelle",
      },
      {
        icon: UserRound,
        title: "Couple de retraités",
        text: "Un contrat commun peut être plus avantageux ; vérifiez si les garanties conviennent aux deux profils.",
        beneficiaries: "couple",
        cta: "Comparer pour le couple",
      },
      {
        icon: UserRound,
        title: "Senior 80 ans et +",
        text: "Priorisez l'hospitalisation et les soins à domicile ; certains contrats n'ont ni délai de carence ni questionnaire médical.",
        beneficiaries: "moi",
        cta: "Comparer ma mutuelle",
      },
    ],
  },
  steps: makeSteps(
    "Seul ou en couple, pour obtenir une simulation personnalisée.",
    "Votre âge, votre régime et les garanties qui comptent pour vous.",
  ),
  sections: [
    {
      title: "Résiliation de l'ancienne mutuelle",
      paragraphs: [
        "Depuis la loi Châtel, vous pouvez résilier votre mutuelle chaque année à sa date anniversaire avec 2 mois de préavis. Votre conseiller Safe Courtage s'en charge pour vous, gratuitement.",
      ],
    },
    {
      title: "Contrat Madelin pour les TNS retraités",
      paragraphs: [
        "Si vous étiez indépendant ou profession libérale, certains contrats senior conservent l'avantage fiscal Madelin. Vérifiez avec votre conseiller.",
      ],
    },
  ],
  faq: [
    {
      q: "À quel âge prendre une mutuelle senior ?",
      a: [
        "Il n'existe pas d'âge légal pour souscrire une mutuelle senior. La plupart des assureurs adaptent leurs offres à partir de 60 ans, lorsque les besoins en hospitalisation et en dentaire augmentent. Anticiper avant 65 ans vous permet d'obtenir de meilleures garanties sans délai de carence.",
      ],
    },
    {
      q: "Peut-on changer de mutuelle à 70 ans ?",
      a: [
        "Oui, à tout moment après la première année de contrat (loi Châtel). Certains assureurs appliquent des délais de carence lors d'un changement tardif. Votre conseiller Safe Courtage s'assure que votre nouveau contrat offre une couverture immédiate.",
      ],
    },
    {
      q: "La mutuelle senior couvre-t-elle les aides auditives ?",
      a: [
        "Depuis la réforme 100 % Santé, certains appareils auditifs sont intégralement remboursés par la Sécurité sociale + mutuelle. Les modèles premium restent partiellement à la charge du patient : une bonne mutuelle senior peut prendre en charge 500 à 1 000 € de reste à charge.",
      ],
    },
    {
      q: "Peut-on cumuler mutuelle senior et CSS ?",
      a: [
        "La Complémentaire Santé Solidaire (CSS) est réservée aux personnes sous plafond de ressources. Si vous y êtes éligible, elle remplace avantageusement une mutuelle senior classique. Votre conseiller vérifie votre éligibilité gratuitement.",
      ],
    },
  ],
  finalCta: {
    title: "Trouvez la mutuelle senior au juste prix.",
    text: "Comparez en 2 minutes nos formules adaptées aux retraités, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les mutuelles senior",
}
