import { Building2, Castle, Clock, Headset, Home, KeyRound, PiggyBank } from "lucide-react"
import { pages } from "@/lib/data/pages"
import { type LandingConfig, makeSteps } from "../types"

const legacy = pages.find((page) => page.id === "assurance-habitation")

export const habitationLanding: LandingConfig = {
  productType: "habitation",
  breadcrumb: "Assurance habitation",
  meta: {
    title: "Comparateur assurance habitation : devis gratuit en 2 minutes | Safe Courtage",
    description:
      "Locataire ou propriétaire, comparez 3 formules d'assurance habitation adaptées à votre logement. Tarif indicatif immédiat, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Assurance habitation :",
    titleAccent: "protégez votre logement au meilleur prix",
    bullets: ["Jusqu'à 238 € d'économies* sur votre assurance habitation", "Locataire ou propriétaire : vos formules en 2 minutes"],
    // Same "238 €" figure as the existing site copy — to be confirmed by Safe Courtage.
    footnote: "* Montant maximal à titre indicatif : l'économie réelle dépend de votre contrat actuel et de votre logement.",
    image: legacy?.image,
    pickerLabel: "Mon logement",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules adaptées à votre logement." },
    { icon: PiggyBank, title: "Jusqu'à 238 €*", text: "d'économies par an en changeant d'assurance habitation." },
    { icon: Headset, title: "Un conseiller dédié", text: "pour confirmer votre tarif et résilier votre ancien contrat." },
  ],
  prices: {
    title: "Combien coûte une assurance habitation ?",
    intro:
      "Le tarif dépend du type de logement, de votre statut d'occupation et du niveau de garanties. Voici des tarifs mensuels indicatifs avec un niveau de garanties standard.",
    rowHeader: "Logement",
    reference: { beneficiaries: "appartement", regimeSocial: "proprietaire-occupant", age: 40 },
    rows: [
      { label: "Appartement (locataire)", beneficiaries: "location", regimeSocial: "locataire" },
      { label: "Appartement (propriétaire)", beneficiaries: "appartement" },
      { label: "Maison (propriétaire)", beneficiaries: "maison" },
      { label: "Résidence secondaire", beneficiaries: "residence-secondaire" },
    ],
    note: "Tarifs simulés à titre indicatif (hors zone à tarif majoré), confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Que couvre une assurance habitation ?",
    intro:
      "L'assurance multirisque habitation protège à la fois votre logement, vos biens et votre responsabilité civile. Vous choisissez le niveau de chaque garantie selon la valeur de vos biens.",
    examples: {
      degatsDesEaux: "Fuites, ruptures de canalisation, infiltrations, débordements",
      volCambriolage: "Vol avec effraction, vandalisme, remplacement des serrures",
      responsabiliteCivile: "Dommages causés aux voisins ou à des tiers par vous ou votre famille",
      equipements: "Électroménager, multimédia, mobilier, dommages électriques",
    },
    note: "L'incendie et les catastrophes naturelles sont couverts par tout contrat multirisque habitation.",
  },
  profiles: {
    title: "Quelle assurance habitation selon votre logement ?",
    intro: "Vos obligations et vos besoins varient selon que vous êtes locataire, propriétaire ou que le logement est occasionnel.",
    items: [
      {
        icon: KeyRound,
        title: "Locataire",
        text: "L'assurance des risques locatifs est obligatoire. Ajoutez la protection de vos biens si leur valeur le justifie.",
        beneficiaries: "location",
        cta: "Assurer ma location",
      },
      {
        icon: Building2,
        title: "Appartement",
        text: "En copropriété, la responsabilité civile est obligatoire. Vérifiez la garantie dégâts des eaux, sinistre le plus fréquent en immeuble.",
        beneficiaries: "appartement",
        cta: "Assurer mon appartement",
      },
      {
        icon: Home,
        title: "Maison",
        text: "Pensez aux dépendances, au jardin et à la piscine : ils ne sont pas toujours inclus dans les formules d'entrée de gamme.",
        beneficiaries: "maison",
        cta: "Assurer ma maison",
      },
      {
        icon: Castle,
        title: "Résidence secondaire",
        text: "Un logement souvent inoccupé est plus exposé au vol : vérifiez les conditions de la garantie en cas d'absence prolongée.",
        beneficiaries: "residence-secondaire",
        cta: "Assurer ma résidence",
      },
    ],
  },
  steps: makeSteps(
    "Appartement, maison, location ou résidence secondaire.",
    "Statut d'occupation, code postal et niveau souhaité pour chaque garantie.",
  ),
  sections: (legacy?.sections ?? []).map((section) => ({ ...section, image: section.image ?? undefined })),
  faq: legacy?.faq ?? [],
  finalCta: { title: "Prêt à mieux protéger votre logement ?", text: "Comparez nos formules en 2 minutes, gratuitement et sans engagement." },
  ctaLabel: "Comparer les assurances habitation",
}
