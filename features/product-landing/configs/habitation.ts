import { Building2, Castle, Clock, Headset, Home, KeyRound, PiggyBank } from "lucide-react"
import {
  estimateHomeInsurance,
  formatEuro,
  formatMonthly,
  type HomeStatus,
  type HomeType,
  type HomeUsage,
} from "@/lib/habitation/estimate"
import { type LandingConfig, makeSteps, type SimulatorShowcase } from "../types"

/** A home in a standard-rate area, priced by the quick estimator (the same figures the visitor gets). */
function example(homeType: HomeType, status: HomeStatus, surface: number, usage: HomeUsage = status === "pno" ? "loue" : "principale") {
  return estimateHomeInsurance({ homeType, status, usage, surface, postalCode: "45000", city: "" })
}

const HERO_EXAMPLE = example("appartement", "locataire", 45)

const TABLE_ROWS: { label: string; homeType: HomeType; status: HomeStatus; usage?: HomeUsage }[] = [
  { label: "Appartement (locataire)", homeType: "appartement", status: "locataire" },
  { label: "Appartement (propriétaire)", homeType: "appartement", status: "proprietaire" },
  { label: "Maison (locataire)", homeType: "maison", status: "locataire" },
  { label: "Maison (propriétaire)", homeType: "maison", status: "proprietaire" },
  { label: "Appartement loué (PNO)", homeType: "appartement", status: "pno" },
  { label: "Résidence secondaire (maison)", homeType: "maison", status: "proprietaire", usage: "secondaire" },
]

const habitationShowcase: SimulatorShowcase = {
  coverage: "levels",
  advisorLine: "Un conseiller confirme votre tarif",
  heroCard: {
    caption: "Exemple · appartement de 45 m², locataire",
    label: "Votre assurance à partir de",
    value: `${formatMonthly(HERO_EXAMPLE.monthly)} / mois`,
    rows: [
      { label: "Soit par an", value: formatEuro(HERO_EXAMPLE.yearly) },
      { label: "Garanties", value: "Incendie, dégâts des eaux, RC" },
      { label: "Usage", value: "Résidence principale" },
    ],
  },
  table: {
    highlight: 0,
    columns: ["40 m²", "80 m²", "120 m²"],
    rows: TABLE_ROWS.map(({ label, homeType, status, usage }) => ({
      label,
      values: [40, 80, 120].map((surface) => `${formatMonthly(example(homeType, status, surface, usage).monthly)} / mois`),
    })),
  },
}

export const habitationLanding: LandingConfig = {
  productType: "habitation",
  breadcrumb: "Assurance habitation",
  meta: {
    title: "Assurance habitation : votre tarif gratuit en moins d'une minute",
    description:
      "Locataire ou propriétaire, appartement ou maison : estimez le prix de votre assurance habitation. Votre tarif en moins d'une minute, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Assurance habitation :",
    titleAccent: "protégez votre logement au meilleur prix",
    bullets: ["Jusqu'à 238 € d'économies* sur votre assurance habitation", "Locataire ou propriétaire : votre tarif en moins d'une minute"],
    // Same "238 €" figure as the existing site copy — to be confirmed by Safe Courtage.
    footnote: "* Montant maximal à titre indicatif : l'économie réelle dépend de votre contrat actuel et de votre logement.",
    pickerLabel: "Mon logement",
  },
  stats: [
    { icon: Clock, title: "1 minute", text: "pour estimer le prix de l'assurance de votre logement." },
    { icon: PiggyBank, title: "Jusqu'à 238 €*", text: "d'économies par an en changeant d'assurance habitation." },
    { icon: Headset, title: "Un conseiller dédié", text: "pour confirmer votre tarif et résilier votre ancien contrat." },
  ],
  prices: {
    title: "Combien coûte une assurance habitation ?",
    intro:
      "Le tarif dépend du type de logement, de votre statut, de la surface et de la localisation. Voici des estimations mensuelles en formule standard, calculées avec notre simulateur.",
    rowHeader: "Logement",
    reference: { beneficiaries: "appartement", regimeSocial: "proprietaire-occupant", age: 40 },
    rows: [
      { label: "Appartement (locataire)", beneficiaries: "location", regimeSocial: "locataire" },
      { label: "Appartement (propriétaire)", beneficiaries: "appartement" },
      { label: "Maison (propriétaire)", beneficiaries: "maison" },
      { label: "Résidence secondaire", beneficiaries: "residence-secondaire" },
    ],
    note: "Exemples tarifaires fictifs, hors zone à tarif majoré, calculés avec les tarifs moyens du marché observés en 2026 ; le tarif réel est confirmé par un conseiller avant toute souscription.",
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
  sections: [
    {
      title: "Safe Courtage, votre courtier en assurance habitation",
      paragraphs: [
        "En tant que courtier indépendant, Safe Courtage compare pour vous les offres de ses partenaires assureurs afin de vous proposer la multirisque habitation la plus adaptée à votre logement, à votre situation et à votre budget.",
        "Un conseiller dédié vous accompagne de la comparaison jusqu'à la signature, et peut se charger de la résiliation de votre contrat actuel dès la première année.",
      ],
      image: "/images/4.jpg",
    },
    {
      title: "Propriétaire ou locataire : des obligations différentes",
      paragraphs: [
        "Le locataire est tenu de souscrire a minima une assurance des risques locatifs couvrant les dégâts des eaux, l'incendie et l'explosion. Le propriétaire occupant n'est pas légalement obligé de s'assurer, mais aucune banque n'accorde un prêt immobilier sans assurance habitation.",
        "En copropriété, chaque copropriétaire doit au moins couvrir sa responsabilité civile. La garantie dégâts des eaux est particulièrement importante en immeuble collectif, car un sinistre peut rapidement affecter plusieurs appartements.",
      ],
      image: "/images/5.jpg",
    },
    {
      title: "Comment choisir son niveau de garanties ?",
      paragraphs: [
        "Pour un appartement en location, une formule essentielle couvrant les risques locatifs et la responsabilité civile suffit souvent. Si la valeur de votre mobilier est significative, ajoutez la garantie vol et cambriolage.",
        "Pour une maison ou un appartement dont vous êtes propriétaire, le niveau standard ou étendu est recommandé : il couvre le rééquipement à neuf, les dommages aux équipements et une assistance 24h/24.",
        "Dans tous les cas, vérifiez les plafonds d'indemnisation et les franchises avant de signer : un contrat moins cher peut s'avérer plus coûteux après un sinistre si ses plafonds sont insuffisants.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance habitation est-elle obligatoire ?",
      a: [
        "Elle est obligatoire pour les locataires, qui doivent au minimum couvrir les risques locatifs (incendie, dégâts des eaux, explosion). Pour les propriétaires, elle n'est pas légalement obligatoire, mais pratiquement indispensable : les banques l'exigent pour tout prêt immobilier, et les syndicats de copropriété pour les copropriétaires.",
      ],
    },
    {
      q: "Quels sont les sinistres les plus couverts par l'assurance habitation ?",
      a: [
        "Les dégâts des eaux représentent la majorité des sinistres en France, suivis par les incendies, les vols avec effraction et les bris de glace. Tout contrat multirisque habitation couvre également les catastrophes naturelles reconnues par arrêté ministériel.",
      ],
    },
    {
      q: "Comment est calculé le montant de l'assurance habitation ?",
      a: [
        "Le tarif tient compte du type de logement (appartement, maison), de sa superficie, de sa localisation, de votre statut (locataire, propriétaire), de la valeur estimée de vos biens et du niveau de garanties choisi.",
      ],
    },
    {
      q: "Peut-on changer d'assurance habitation en cours d'année ?",
      a: [
        "Oui. La loi Hamon permet de résilier votre assurance habitation à tout moment après un an de contrat, sans frais ni justification. La résiliation prend effet un mois après la réception de la demande. Votre nouveau courtier peut se charger de toutes les démarches.",
      ],
    },
    {
      q: "Le propriétaire non occupant (PNO) doit-il s'assurer ?",
      a: [
        "Oui, le propriétaire non occupant est légalement obligé de souscrire une assurance PNO depuis la loi ALUR de 2014. Elle couvre votre responsabilité civile en cas de sinistre survenant dans votre logement entre deux locations.",
      ],
    },
    {
      q: "Qu'est-ce que la garantie rééquipement à neuf ?",
      a: [
        "Sans cette garantie, l'assureur indemnise vos biens en tenant compte de leur vétusté. Avec la garantie rééquipement à neuf, il vous rembourse le prix d'achat d'un bien équivalent neuf, sans déduction pour usure. Elle est incluse dans les formules Standard et supérieures chez Safe Courtage.",
      ],
    },
  ],
  finalCta: { title: "Prêt à mieux protéger votre logement ?", text: "Estimez votre tarif en moins d'une minute, gratuitement et sans engagement." },
  ctaLabel: "Estimer mon assurance habitation",
  quoteUrl: "/simulateur-habitation",
  showcase: habitationShowcase,
}
