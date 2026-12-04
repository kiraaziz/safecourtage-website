import { Clock, Headset, PiggyBank, UserRound, UsersRound } from "lucide-react"
import { pages } from "@/lib/data/pages"
import { type LandingConfig, makeSteps } from "../types"

const legacy = pages.find((page) => page.id === "mutuelle-sante")

export const santeLanding: LandingConfig = {
  productType: "sante",
  breadcrumb: "Mutuelle santé",
  meta: {
    title: "Comparateur mutuelle santé : devis gratuit en 2 minutes | Safe Courtage",
    description:
      "Comparez 3 formules de mutuelle santé adaptées à votre profil en 2 minutes. Tarifs indicatifs immédiats, gratuit et sans engagement, avec un conseiller Safe Courtage dédié.",
  },
  hero: {
    titleStart: "Mutuelle santé :",
    titleAccent: "comparez et économisez",
    bullets: ["Jusqu'à 478 € d'économies* sur votre mutuelle", "Vos formules comparées en 2 minutes"],
    // Same "478 €" figure as the existing site copy — to be confirmed by Safe Courtage.
    footnote: "* Montant maximal à titre indicatif : l'économie réelle dépend de votre contrat actuel et de votre profil.",
    image: legacy?.image,
    pickerLabel: "Je souhaite assurer",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules adaptées à votre profil." },
    { icon: PiggyBank, title: "Jusqu'à 478 €*", text: "d'économies par an en changeant de mutuelle." },
    { icon: Headset, title: "Un conseiller dédié", text: "pour confirmer votre tarif et gérer la résiliation." },
  ],
  prices: {
    title: `Quel est le prix d'une mutuelle santé en ${new Date().getFullYear()} ?`,
    intro:
      "Le tarif dépend surtout de l'âge, du niveau de garanties et du lieu de résidence. Voici des tarifs mensuels indicatifs pour une personne seule au régime général, avec un niveau de garanties moyen.",
    rowHeader: "Âge",
    reference: { beneficiaries: "moi", regimeSocial: "general", age: 35 },
    rows: [25, 35, 45, 55, 65, 75].map((age) => ({ label: `${age} ans`, age })),
    note: "Tarifs simulés à titre indicatif (hors zone à tarif majoré), confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Quelles garanties choisir pour sa mutuelle santé ?",
    intro:
      "Une mutuelle complète les remboursements de la Sécurité sociale sur quatre grands postes. Pour chacun, vous choisissez un niveau exprimé en pourcentage de la base de remboursement (BR).",
    examples: {
      soinsCourants: "Médecin généraliste et spécialiste, pharmacie, analyses, radiologie",
      hospitalisation: "Frais de séjour, chambre particulière, dépassements d'honoraires",
      optique: "Montures, verres, lentilles, chirurgie réfractive",
      dentaire: "Soins, prothèses, implants, orthodontie",
    },
    note: "100 % BR correspond au remboursement minimum ; au-delà, la mutuelle prend en charge tout ou partie des dépassements d'honoraires.",
  },
  profiles: {
    title: "Quelle mutuelle choisir selon votre profil ?",
    intro: "Vos besoins de santé évoluent avec votre situation. Nos conseils pour viser juste, sans payer pour des garanties inutiles.",
    items: [
      {
        icon: UserRound,
        title: "Jeune actif",
        text: "Privilégiez une formule économique centrée sur les soins courants, quitte à renforcer l'optique ou le dentaire plus tard.",
        beneficiaries: "moi",
        cta: "Comparer pour moi",
      },
      {
        icon: UsersRound,
        title: "Couple",
        text: "Un contrat commun est souvent plus avantageux que deux contrats séparés, avec des garanties ajustées pour chacun.",
        beneficiaries: "couple",
        cta: "Comparer pour un couple",
      },
      {
        icon: UsersRound,
        title: "Famille",
        text: "Misez sur le dentaire (orthodontie) et l'optique pour les enfants ; certaines formules offrent la gratuité dès le 3e enfant.",
        beneficiaries: "famille",
        cta: "Comparer pour la famille",
      },
      {
        icon: UserRound,
        title: "Senior",
        text: "Renforcez l'hospitalisation, l'audition et le dentaire : ce sont les postes qui pèsent le plus après 60 ans.",
        beneficiaries: "moi",
        cta: "Comparer ma mutuelle senior",
      },
    ],
  },
  steps: makeSteps(
    "Vous seul, en couple, avec vos enfants ou toute la famille.",
    "Âge, régime, code postal et niveau souhaité par poste de soins.",
  ),
  sections: (legacy?.sections ?? []).map((section) => ({ ...section, image: section.image ?? undefined })),
  faq: legacy?.faq ?? [],
  finalCta: { title: "Prêt à payer le juste prix ?", text: "Comparez nos formules en 2 minutes, gratuitement et sans engagement." },
  ctaLabel: "Comparer les mutuelles",
}
