/**
 * Static configuration of the insurance products offered in the quote funnel.
 * Pure data — no React, no Next.js. Shared by the client funnel, the fake
 * comparator and the server-side validation of `/api/crm/leads`.
 */

export const INSURANCE_TYPES = ["sante", "auto", "habitation", "emprunteur", "rcpro", "moto", "prevoyance", "animaux"] as const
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
  | "landmark"
  | "repeat"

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
  /** Overrides the product's `levelDisplay` for this category only (e.g. optique in euros). */
  levelDisplay?: Record<CoverageLevel, string>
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
  /** Selling points shown on each simulated formula (Essentielle, Équilibre, Intégrale). */
  tierHighlights: readonly [readonly string[], readonly string[], readonly string[]]
  /** Optional add-ons the visitor can tick on the needs step (sent as `quoteRequest.extras`). */
  extras?: readonly ExtraOption[]
}

export type ExtraOption = {
  key: string
  label: string
  description: string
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
      {
        key: "soinsCourants",
        label: "Soins courants",
        description: "Consultations, pharmacie, analyses",
        levelDisplay: { eco: "100%", moyen: "150%", renforce: "200%", max: "250%" },
      },
      { key: "hospitalisation", label: "Hospitalisation", description: "Séjour, chambre particulière, honoraires" },
      {
        key: "optique",
        label: "Optique",
        description: "Lunettes, lentilles, chirurgie",
        levelDisplay: { eco: "100%", moyen: "200 €", renforce: "300 €", max: "450 €" },
      },
      { key: "dentaire", label: "Dentaire", description: "Soins, prothèses, orthodontie" },
    ],
    levelDisplay: { eco: "100%", moyen: "150%", renforce: "250%", max: "400%" },
    extras: [
      { key: "medecineDouce", label: "Médecine douce", description: "Ostéopathie, acupuncture, naturopathie…" },
      { key: "cureThermale", label: "Cure thermale", description: "Soins, hébergement et transport" },
    ],
    basePrice: 38,
    tierHighlights: [
      ["Tiers payant", "Sans délai de carence", "Résiliable après un an"],
      ["Tiers payant", "Assistance 24h/24", "Conseiller dédié", "Résiliable après un an"],
      ["Tiers payant", "Assistance 24h/24", "Conseiller dédié", "Médecines douces incluses"],
    ],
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
        { value: "electrique", label: "Électrique / Hybride", description: "Voiture électrique ou hybride", icon: "car-front" },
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
    tierHighlights: [
      ["Responsabilité civile incluse", "Assistance panne", "Résiliable après un an"],
      ["Assistance 0 km", "Bris de glace inclus", "Conseiller dédié", "Résiliable après un an"],
      ["Assistance 0 km", "Véhicule de prêt", "Garantie du conducteur", "Conseiller dédié"],
    ],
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
    tierHighlights: [
      ["Responsabilité civile vie privée", "Assistance 24h/24", "Résiliable après un an"],
      ["Rééquipement à neuf", "Assistance 24h/24", "Conseiller dédié", "Résiliable après un an"],
      ["Rééquipement à neuf", "Objets de valeur", "Dommages électriques", "Conseiller dédié"],
    ],
  },
  emprunteur: {
    type: "emprunteur",
    label: "Assurance emprunteur",
    shortLabel: "Emprunteur",
    icon: "landmark",
    subject: {
      title: "Quel est votre projet ?",
      subtitle: "Votre projet immobilier détermine les garanties exigées par la banque.",
      options: [
        { value: "residence-principale", label: "Résidence principale", description: "Achat de votre logement", icon: "home" },
        { value: "residence-secondaire", label: "Résidence secondaire", description: "Logement occasionnel", icon: "castle" },
        { value: "investissement-locatif", label: "Investissement locatif", description: "Bien mis en location", icon: "key" },
        { value: "changement", label: "Changer d'assurance", description: "Prêt déjà en cours", icon: "repeat" },
      ],
    },
    situation: {
      label: "Statut professionnel",
      options: [
        { value: "salarie", label: "Salarié du privé" },
        { value: "fonctionnaire", label: "Fonctionnaire" },
        { value: "independant", label: "Indépendant / profession libérale" },
        { value: "sans-activite", label: "Retraité ou sans activité" },
      ],
    },
    birthYearLabel: "Année de naissance",
    subjectsWithSpouse: [],
    coverage: [
      { key: "decesPtia", label: "Décès & PTIA", description: "Perte totale et irréversible d'autonomie" },
      { key: "invalidite", label: "Invalidité (IPT / IPP)", description: "Invalidité permanente totale ou partielle" },
      { key: "incapacite", label: "Incapacité (ITT)", description: "Arrêt de travail temporaire" },
      { key: "perteEmploi", label: "Perte d'emploi", description: "Chômage, garantie optionnelle" },
    ],
    levelDisplay: { eco: "Socle", moyen: "Standard", renforce: "Étendu", max: "Sur-mesure" },
    basePrice: 24,
    tierHighlights: [
      ["Décès & PTIA", "Changement possible à tout moment", "Attestation pour la banque"],
      ["Équivalence de garanties vérifiée", "Décès, PTIA, IPT & ITT", "Conseiller dédié"],
      ["Toutes garanties y compris IPP", "Perte d'emploi en option", "Conseiller dédié"],
    ],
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
    tierHighlights: [
      ["RC professionnelle", "Attestation immédiate", "Résiliable chaque année"],
      ["RC professionnelle", "Défense pénale et recours", "Conseiller dédié"],
      ["RC professionnelle", "Défense pénale et recours", "Perte d'exploitation", "Conseiller dédié"],
    ],
  },
  moto: {
    type: "moto",
    label: "Assurance moto",
    shortLabel: "Moto",
    icon: "bike",
    subject: {
      title: "Quel deux-roues souhaitez-vous assurer ?",
      subtitle: "Choisissez la catégorie de votre véhicule.",
      options: [
        { value: "moto", label: "Moto", description: "Moto > 125 cc", icon: "bike" },
        { value: "scooter-125", label: "Scooter 125 cc", description: "Cylindrée limitée à 125 cc", icon: "bike" },
        { value: "scooter", label: "Scooter > 125 cc", description: "Grand scooter, maxi-scooter", icon: "bike" },
        { value: "cyclomoteur", label: "Cyclomoteur 50 cc", description: "Sans permis moto", icon: "bike" },
      ],
    },
    situation: {
      label: "Profil conducteur",
      options: [
        { value: "debutant", label: "Débutant (< 2 ans de permis moto)" },
        { value: "experimente", label: "Motard expérimenté" },
        { value: "bonus-max", label: "Bonus maximal (0,50)" },
        { value: "malusse", label: "Conducteur malussé" },
      ],
    },
    birthYearLabel: "Naissance conducteur",
    subjectsWithSpouse: [],
    coverage: [
      { key: "rc", label: "Responsabilité civile", description: "Obligatoire : dommages aux tiers" },
      { key: "volIncendie", label: "Vol & incendie", description: "Protection du véhicule" },
      { key: "dommages", label: "Dommages collisions", description: "Accidents responsables ou sans tiers" },
      { key: "equipements", label: "Équipements conducteur", description: "Casque, blouson, gants" },
    ],
    levelDisplay: { eco: "Tiers", moyen: "Intermédiaire", renforce: "Étendu", max: "Tous risques" },
    basePrice: 20,
    tierHighlights: [
      ["Responsabilité civile incluse", "Assistance panne", "Résiliable après un an"],
      ["Vol & incendie inclus", "Assistance 0 km", "Conseiller dédié", "Résiliable après un an"],
      ["Tous risques", "Équipements conducteur", "Véhicule de prêt", "Conseiller dédié"],
    ],
  },
  prevoyance: {
    type: "prevoyance",
    label: "Prévoyance",
    shortLabel: "Prévoyance",
    icon: "shield",
    subject: {
      title: "Quel est votre statut professionnel ?",
      subtitle: "Votre statut détermine les garanties les mieux adaptées.",
      options: [
        { value: "salarie", label: "Salarié", description: "Secteur privé ou public", icon: "briefcase" },
        { value: "tns", label: "Indépendant / TNS", description: "Auto-entrepreneur, libéral", icon: "store" },
        { value: "dirigeant", label: "Dirigeant de société", description: "Gérant, président", icon: "briefcase" },
        { value: "retraite", label: "Retraité", description: "Prévoyance à la retraite", icon: "user" },
      ],
    },
    situation: {
      label: "Situation familiale",
      options: [
        { value: "seul", label: "Célibataire / Divorcé" },
        { value: "marie", label: "Marié / Pacsé" },
        { value: "marie-enfants", label: "Marié avec enfants" },
        { value: "seul-enfants", label: "Parent isolé" },
      ],
    },
    birthYearLabel: "Année de naissance",
    subjectsWithSpouse: [],
    coverage: [
      { key: "deces", label: "Décès & PTIA", description: "Capital versé aux proches" },
      { key: "itt", label: "Incapacité de travail (ITT)", description: "Revenus maintenus en arrêt" },
      { key: "invalidite", label: "Invalidité permanente", description: "Rente mensuelle IPP/IPT" },
      { key: "ijh", label: "Hospitalisation (IJH)", description: "Indemnité journalière" },
    ],
    levelDisplay: { eco: "Socle", moyen: "Standard", renforce: "Étendu", max: "Premium" },
    basePrice: 25,
    tierHighlights: [
      ["Décès & PTIA", "Capital famille protégé", "Résiliable chaque année"],
      ["Décès, PTIA & ITT", "Franchise 15 jours", "Conseiller dédié"],
      ["Toutes garanties", "Franchise 3 jours", "IJH hospitalisation incluse", "Conseiller dédié"],
    ],
  },
  animaux: {
    type: "animaux",
    label: "Assurance animaux",
    shortLabel: "Animaux",
    icon: "heart",
    subject: {
      title: "Quel animal souhaitez-vous assurer ?",
      subtitle: "Le type d'animal détermine les couvertures disponibles.",
      options: [
        { value: "chien", label: "Chien", description: "Toutes races et tailles", icon: "heart" },
        { value: "chat", label: "Chat", description: "Chat d'intérieur ou extérieur", icon: "heart" },
        { value: "chien-categorie", label: "Chien catégorisé", description: "Race catégorisée (1re ou 2e)", icon: "shield" },
        { value: "nac", label: "NAC", description: "Lapin, rongeur, reptile, oiseau", icon: "heart" },
      ],
    },
    situation: {
      label: "Âge de l'animal",
      options: [
        { value: "bebe", label: "Moins de 1 an" },
        { value: "jeune", label: "1 à 5 ans" },
        { value: "adulte", label: "5 à 10 ans" },
        { value: "senior", label: "Plus de 10 ans" },
      ],
    },
    birthYearLabel: "Votre année de naissance",
    subjectsWithSpouse: [],
    coverage: [
      { key: "accidents", label: "Accidents", description: "Soins vétérinaires après accident" },
      { key: "maladies", label: "Maladies", description: "Traitements médicaux et chirurgie" },
      { key: "prevention", label: "Prévention", description: "Vaccins, vermifuges, stérilisation" },
      { key: "rcAnimal", label: "Responsabilité civile", description: "Dommages causés à des tiers" },
    ],
    levelDisplay: { eco: "Accident", moyen: "Maladie+", renforce: "Complet", max: "Premium" },
    basePrice: 15,
    tierHighlights: [
      ["Accidents uniquement", "Urgences vétérinaires 24h/24", "Résiliable après un an"],
      ["Accidents & maladies", "Chirurgie couverte", "Conseiller dédié"],
      ["Couverture complète", "Prévention & RC incluses", "Dentaire couvert", "Conseiller dédié"],
    ],
  },
}

export function isInsuranceType(value: unknown): value is InsuranceType {
  return typeof value === "string" && (INSURANCE_TYPES as readonly string[]).includes(value)
}

export function requiresSpouse(type: InsuranceType, subject: string): boolean {
  return PRODUCTS[type].subjectsWithSpouse.includes(subject)
}

export function requiresChildren(_type: InsuranceType, subject: string): boolean {
  return subject === "enfants" || subject === "famille"
}

/** Label for a coverage level in one category, falling back to the product-wide label. */
export function coverageLevelDisplay(product: ProductConfig, category: CoverageCategory, level: CoverageLevel): string {
  return (category.levelDisplay ?? product.levelDisplay)[level]
}
