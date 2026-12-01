/**
 * Static configuration of the insurance products offered in the quote funnel.
 * Pure data — no React, no Next.js. Shared by the client funnel, the fake
 * comparator and the server-side validation of `/api/crm/leads`.
 */

export const INSURANCE_TYPES = ["sante", "auto", "habitation", "rcpro"] as const
export type InsuranceType = (typeof INSURANCE_TYPES)[number]

export const COVERAGE_LEVELS = ["eco", "moyen", "renforce", "max"] as const
export type CoverageLevel = (typeof COVERAGE_LEVELS)[number]

export const COVERAGE_LEVEL_LABELS: Record<CoverageLevel, string> = {
  eco: "Éco",
  moyen: "Moyen",
  renforce: "Renforcé",
  max: "Max",
}

/** Icon keys are resolved to lucide icons in the UI layer. */
export type OptionIcon =
  | "user"
  | "heart"
  | "baby"
  | "users"
  | "car"
  | "car-front"
  | "bike"
  | "truck"
  | "building"
  | "home"
  | "key"
  | "castle"
  | "briefcase"
  | "laptop"
  | "hammer"
  | "store"
  | "stethoscope"
  | "shield"

export type ChoiceOption = {
  value: string
  label: string
  description: string
  icon: OptionIcon
}

export type SelectOption = { value: string; label: string }

export type CoverageCategory = {
  key: string
  label: string
  description: string
}

export type ProductConfig = {
  type: InsuranceType
  label: string
  shortLabel: string
  icon: OptionIcon
  /** Step 1 — "Qui / quoi souhaitez-vous assurer ?" (sent as `beneficiaries`). */
  subject: {
    title: string
    subtitle: string
    options: readonly ChoiceOption[]
  }
  /** Step 2 — situation select (sent as `profile.regimeSocial`). */
  situation: {
    label: string
    options: readonly SelectOption[]
  }
  birthYearLabel: string
  /** Subjects that require a second birth year (spouse). */
  subjectsWithSpouse: readonly string[]
  /** Step 3 — the four coverage categories. */
  coverage: readonly [CoverageCategory, CoverageCategory, CoverageCategory, CoverageCategory]
  /** How a level is rendered on offer cards (e.g. "150%" for santé). */
  levelDisplay: Record<CoverageLevel, string>
  /** Base monthly price (€) used by the fake comparator. */
  basePrice: number
}

export const PRODUCTS: Record<InsuranceType, ProductConfig> = {
  sante: {
    type: "sante",
    label: "Santé / Mutuelle",
    shortLabel: "Santé",
    icon: "stethoscope",
    subject: {
      title: "Qui souhaitez-vous assurer ?",
      subtitle: "Sélectionnez les personnes à couvrir par votre complémentaire santé.",
      options: [
        { value: "moi", label: "Moi uniquement", description: "Une couverture individuelle", icon: "user" },
        { value: "couple", label: "Moi et mon conjoint", description: "Une formule pour deux", icon: "heart" },
        { value: "enfants", label: "Moi et mes enfants", description: "Parent et enfant(s) à charge", icon: "baby" },
        { value: "famille", label: "Toute la famille", description: "Conjoint et enfant(s) inclus", icon: "users" },
      ],
    },
    situation: {
      label: "Régime social",
      options: [
        { value: "general", label: "Régime Général" },
        { value: "tns", label: "Indépendant / TNS" },
        { value: "retraite", label: "Retraité" },
        { value: "alsace-moselle", label: "Alsace-Moselle" },
      ],
    },
    birthYearLabel: "Année de naissance",
    subjectsWithSpouse: ["couple", "famille"],
    coverage: [
      { key: "soinsCourants", label: "Soins courants", description: "Consultations, pharmacie, analyses" },
      { key: "hospitalisation", label: "Hospitalisation", description: "Séjour, chambre particulière, honoraires" },
      { key: "optique", label: "Optique", description: "Lunettes, lentilles, chirurgie" },
      { key: "dentaire", label: "Dentaire", description: "Soins, prothèses, orthodontie" },
    ],
    levelDisplay: { eco: "100%", moyen: "150%", renforce: "250%", max: "400%" },
    basePrice: 38,
  },
  auto: {
    type: "auto",
    label: "Auto",
    shortLabel: "Auto",
    icon: "car",
    subject: {
      title: "Quel véhicule souhaitez-vous assurer ?",
      subtitle: "Choisissez la catégorie qui correspond le mieux à votre véhicule.",
      options: [
        { value: "citadine", label: "Citadine", description: "Petite voiture urbaine", icon: "car-front" },
        { value: "berline", label: "Berline / SUV", description: "Véhicule familial", icon: "car" },
        { value: "utilitaire", label: "Utilitaire", description: "Usage professionnel léger", icon: "truck" },
        { value: "deux-roues", label: "Deux-roues", description: "Moto ou scooter", icon: "bike" },
      ],
    },
    situation: {
      label: "Profil conducteur",
      options: [
        { value: "jeune-conducteur", label: "Jeune conducteur (< 3 ans de permis)" },
        { value: "experimente", label: "Conducteur expérimenté" },
        { value: "bonus-max", label: "Bonus maximal (0,50)" },
        { value: "malusse", label: "Conducteur malussé" },
      ],
    },
    birthYearLabel: "Naissance conducteur",
    subjectsWithSpouse: [],
    coverage: [
      { key: "responsabiliteCivile", label: "Responsabilité civile", description: "Dommages causés aux tiers" },
      { key: "volIncendie", label: "Vol & incendie", description: "Protection du véhicule" },
      { key: "brisDeGlace", label: "Bris de glace", description: "Pare-brise, vitres, optiques" },
      { key: "assistance", label: "Assistance", description: "Dépannage, véhicule de prêt" },
    ],
    levelDisplay: { eco: "Essentiel", moyen: "Standard", renforce: "Étendu", max: "Tous risques" },
    basePrice: 32,
  },
  habitation: {
    type: "habitation",
    label: "Habitation",
    shortLabel: "Habitation",
    icon: "home",
    subject: {
      title: "Quel logement souhaitez-vous assurer ?",
      subtitle: "Indiquez le type de bien concerné.",
      options: [
        { value: "appartement", label: "Appartement", description: "En immeuble collectif", icon: "building" },
        { value: "maison", label: "Maison", description: "Maison individuelle", icon: "home" },
        { value: "location", label: "Je suis locataire", description: "Assurance locative", icon: "key" },
        { value: "residence-secondaire", label: "Résidence secondaire", description: "Logement occasionnel", icon: "castle" },
      ],
    },
    situation: {
      label: "Statut d'occupation",
      options: [
        { value: "proprietaire-occupant", label: "Propriétaire occupant" },
        { value: "proprietaire-non-occupant", label: "Propriétaire non occupant (PNO)" },
        { value: "locataire", label: "Locataire" },
        { value: "colocataire", label: "Colocataire" },
      ],
    },
    birthYearLabel: "Année de naissance",
    subjectsWithSpouse: [],
    coverage: [
      { key: "degatsDesEaux", label: "Dégâts des eaux", description: "Fuites, infiltrations" },
      { key: "volCambriolage", label: "Vol & cambriolage", description: "Biens mobiliers" },
      { key: "responsabiliteCivile", label: "Responsabilité civile", description: "Dommages aux tiers" },
      { key: "equipements", label: "Équipements", description: "Électroménager, multimédia" },
    ],
    levelDisplay: { eco: "Essentiel", moyen: "Standard", renforce: "Étendu", max: "Premium" },
    basePrice: 14,
  },
  rcpro: {
    type: "rcpro",
    label: "RC Pro",
    shortLabel: "RC Pro",
    icon: "briefcase",
    subject: {
      title: "Quelle est votre activité ?",
      subtitle: "Votre secteur détermine les garanties adaptées.",
      options: [
        { value: "conseil", label: "Conseil & services", description: "Consultant, formateur…", icon: "laptop" },
        { value: "batiment", label: "Bâtiment & artisanat", description: "Artisan, entrepreneur BTP", icon: "hammer" },
        { value: "commerce", label: "Commerce", description: "Boutique, e-commerce", icon: "store" },
        { value: "sante", label: "Professions de santé", description: "Paramédical, bien-être", icon: "stethoscope" },
      ],
    },
    situation: {
      label: "Statut juridique",
      options: [
        { value: "micro-entreprise", label: "Micro-entreprise" },
        { value: "eurl-sasu", label: "EURL / SASU" },
        { value: "sarl-sas", label: "SARL / SAS" },
        { value: "profession-liberale", label: "Profession libérale" },
      ],
    },
    birthYearLabel: "Naissance dirigeant",
    subjectsWithSpouse: [],
    coverage: [
      { key: "responsabiliteCivile", label: "Responsabilité civile", description: "Dommages causés aux clients" },
      { key: "defenseJuridique", label: "Défense juridique", description: "Frais de procédure" },
      { key: "dommagesMateriels", label: "Dommages matériels", description: "Locaux et équipements" },
      { key: "perteExploitation", label: "Perte d'exploitation", description: "Maintien du chiffre d'affaires" },
    ],
    levelDisplay: { eco: "Essentiel", moyen: "Standard", renforce: "Étendu", max: "Premium" },
    basePrice: 29,
  },
}

export function isInsuranceType(value: unknown): value is InsuranceType {
  return typeof value === "string" && (INSURANCE_TYPES as readonly string[]).includes(value)
}

export function requiresSpouse(type: InsuranceType, subject: string): boolean {
  return PRODUCTS[type].subjectsWithSpouse.includes(subject)
}
