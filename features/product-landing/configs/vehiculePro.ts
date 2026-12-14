import { Briefcase, Car, Clock, Headset, PiggyBank, Truck } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const vehiculeProLanding: LandingConfig = {
  productType: "auto",
  breadcrumb: "Assurance véhicule professionnel",
  meta: {
    title: "Assurance véhicule professionnel : devis gratuit | Safe Courtage",
    description:
      "Assurance auto professionnelle pour VTC, taxi, utilitaire, véhicule de société. Couverture usage professionnel obligatoire. Devis gratuit, sans engagement.",
  },
  hero: {
    titleStart: "Assurance véhicule pro :",
    titleAccent: "couverture professionnelle au juste prix",
    bullets: ["Usage professionnel, trajets clients et transport inclus", "Devis personnalisé en 2 minutes"],
    pickerLabel: "Mon véhicule pro",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules d'assurance véhicule professionnel." },
    { icon: PiggyBank, title: "Usage pro couvert", text: "tournées clients, chantiers, déplacements professionnels." },
    { icon: Headset, title: "Expert véhicule pro", text: "votre conseiller connaît les spécificités de l'usage professionnel." },
  ],
  prices: {
    title: "Combien coûte une assurance véhicule professionnel ?",
    intro:
      "Le tarif dépend du type d'usage (livraison, transport de clients, utilitaire…), du véhicule et du profil du conducteur.",
    rowHeader: "Usage",
    reference: { beneficiaries: "berline", regimeSocial: "experimente", age: 38 },
    rows: [
      { label: "Véhicule de société (trajets clients)", beneficiaries: "berline", regimeSocial: "experimente", age: 35 },
      { label: "Utilitaire de livraison", beneficiaries: "utilitaire", regimeSocial: "experimente", age: 38 },
      { label: "VTC / Autoentrepreneur", beneficiaries: "berline", regimeSocial: "experimente", age: 32 },
      { label: "Flotte véhicule PME", beneficiaries: "utilitaire", regimeSocial: "bonus-max", age: 42 },
    ],
    note: "Tarifs indicatifs pour des véhicules professionnels, confirmés par un conseiller selon l'usage exact.",
  },
  guarantees: {
    title: "Quelles garanties pour un véhicule professionnel ?",
    intro:
      "Un véhicule utilisé à titre professionnel doit être déclaré comme tel à l'assureur, au risque de non-garantie en cas de sinistre.",
    examples: {
      responsabiliteCivile: "Obligatoire : dommages aux tiers lors des déplacements professionnels",
      volIncendie: "Vol, incendie et vandalisme du véhicule professionnel",
      brisDeGlace: "Pare-brise et vitres, fréquents sur les utilitaires de chantier",
      assistance: "Panne et dépannage en France et en Europe, véhicule de remplacement",
    },
    note: "Le transport de marchandises ou de passagers à titre onéreux (taxi, VTC, livraison) requiert des garanties spécifiques.",
  },
  profiles: {
    title: "Quelle assurance selon votre activité professionnelle ?",
    intro: "L'usage professionnel couvre des situations différentes selon votre métier.",
    items: [
      {
        icon: Car,
        title: "Véhicule de société",
        text: "Tournées commerciales, visites clients : l'extension d'usage professionnel sur votre contrat auto classique suffit souvent.",
        beneficiaries: "berline",
        cta: "Assurer mon véhicule",
      },
      {
        icon: Truck,
        title: "Utilitaire et fourgon",
        text: "Artisan, livreur : votre utilitaire doit être assuré en usage professionnel. Les marchandises transportées nécessitent une garantie spécifique.",
        beneficiaries: "utilitaire",
        cta: "Assurer mon utilitaire",
      },
      {
        icon: Briefcase,
        title: "VTC / Chauffeur",
        text: "Transport de passagers à titre onéreux : une assurance VTC spécifique est obligatoire, distincte de l'assurance auto classique.",
        beneficiaries: "berline",
        cta: "Assurer mon VTC",
      },
      {
        icon: Briefcase,
        title: "Flotte d'entreprise",
        text: "Plus de 3 véhicules ? Un contrat flotte simplifie la gestion, mutualise les risques et réduit le coût global.",
        beneficiaries: "utilitaire",
        cta: "Assurer ma flotte",
      },
    ],
  },
  steps: makeSteps(
    "Type de véhicule et usage : tourisme professionnel, utilitaire, VTC ou flotte.",
    "Profil du conducteur principal, kilométrage annuel et garanties souhaitées.",
  ),
  sections: [
    {
      title: "Usage professionnel ou personnel : pourquoi la distinction est cruciale",
      paragraphs: [
        "Un contrat d'assurance auto standard couvre les trajets domicile-travail, mais pas les déplacements professionnels (visites clients, chantiers, livraisons). En cas d'accident lors d'un trajet professionnel non déclaré, l'assureur peut refuser la garantie.",
        "Votre conseiller vérifie que votre contrat couvre l'intégralité de vos usages.",
      ],
    },
  ],
  faq: [
    {
      q: "Un véhicule de société peut-il être conduit par plusieurs employés ?",
      a: [
        "Oui. Les contrats flotte ou les avenants multi-conducteurs permettent de déclarer plusieurs conducteurs habituels. Un conducteur non déclaré peut entraîner un refus de garantie en cas d'accident.",
      ],
    },
    {
      q: "Quelle est la différence entre VTC et auto-entrepreneur conducteur ?",
      a: [
        "Un VTC effectue du transport de passagers à titre onéreux avec réservation préalable obligatoire. L'assurance VTC est spécifique et obligatoire. Un auto-entrepreneur utilisant sa voiture pour des visites professionnelles n'a besoin que d'une extension d'usage professionnel sur son contrat auto classique.",
      ],
    },
  ],
  finalCta: {
    title: "Couvrez votre activité professionnelle sereinement.",
    text: "Comparez nos formules véhicule pro en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances véhicule pro",
}
