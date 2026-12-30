/**
 * The car quote questions, grouped into three step pages (`AUTO_SECTION_ITEMS`).
 * Pure data — the funnel hook validates the listed fields, `AutoQuestion` renders the question.
 */

import {
  type AutoForm,
  COMMON_CRMS,
  COMMON_POWERS,
  ENERGIES,
  INSURANCE_STATUSES,
  optionLabel,
  USAGES,
} from "@/lib/quote/auto"
import type { AutoItemId, AutoQuestionId } from "./questions"

type Option = { readonly value: string; readonly label: string; readonly description?: string }
export type AutoField = keyof AutoForm

type Copy = {
  title: string | ((auto: AutoForm) => string)
  why: string
  /** Name of the answer in its summary line, once answered. */
  summary: string
}

export type AutoScreen = Copy &
  (
    | { kind: "brand" }
    | { kind: "model" }
    /** One tap answers and moves on. */
    | { kind: "choice"; field: AutoField; options: readonly Option[] }
    | { kind: "text"; field: AutoField; format: "year" | "date" | "month"; label: string; placeholder: string }
    /** One-tap shortcuts for the usual values, or any value typed. */
    | {
        kind: "pickOrType"
        field: AutoField
        options: readonly Option[]
        format: "power" | "crm"
        inputLabel: string
        placeholder: string
        hint?: string
      }
    | { kind: "postal" }
    /** "Informations complémentaires": optional, folded until opened. */
    | { kind: "extras" }
  )

/** Title and explanation of each car step page. */
export const AUTO_SECTIONS: Record<AutoQuestionId, { title: string; why: string }> = {
  autoVehicle: {
    title: "Votre véhicule",
    why: "Tout figure sur la carte grise. Ces informations permettent de retrouver le véhicule chez les assureurs.",
  },
  autoDriver: {
    title: "Le conducteur principal",
    why: "Votre âge, votre expérience et votre bonus-malus sont les critères de prix de tous les assureurs.",
  },
  autoUsage: {
    title: "Son utilisation",
    why: "L'usage et le lieu de stationnement ajustent le tarif. Les précisions facultatives aident votre conseiller.",
  },
}

export const AUTO_SCREENS: Record<AutoItemId, AutoScreen> = {
  autoBrand: {
    summary: "Marque",
    kind: "brand",
    title: "Quelle est la marque de votre voiture ?",
    why: "Vous la trouvez en rubrique D.1 de la carte grise. Elle permet de retrouver le véhicule chez les assureurs.",
  },
  autoModel: {
    summary: "Modèle",
    kind: "model",
    title: (auto) => (auto.brand ? `Quel modèle de ${auto.brand} ?` : "Quel est le modèle ?"),
    why: "Le modèle fait partie des premiers critères de prix chez tous les assureurs (rubrique D.3 de la carte grise).",
  },
  autoEnergy: {
    summary: "Motorisation",
    kind: "choice",
    field: "energy",
    options: ENERGIES,
    title: "Quelle est sa motorisation ?",
    why: "L'énergie change la valeur du véhicule et le coût des réparations.",
  },
  autoYear: {
    summary: "Mise en circulation",
    kind: "text",
    field: "firstRegistrationYear",
    format: "year",
    label: "Année de 1re mise en circulation",
    placeholder: "Ex. 2019",
    title: "De quelle année est-elle ?",
    why: "L'année figure en rubrique B de la carte grise. L'âge du véhicule compte dans le tarif.",
  },
  autoPower: {
    summary: "Puissance fiscale",
    kind: "pickOrType",
    field: "fiscalPower",
    options: COMMON_POWERS,
    format: "power",
    inputLabel: "Autre puissance (CV)",
    placeholder: "Ex. 9",
    hint: "Rubrique P.6 de la carte grise.",
    title: "Quelle est sa puissance fiscale ?",
    why: "Plus un véhicule est puissant, plus il coûte cher à assurer.",
  },
  autoBirth: {
    summary: "Date de naissance",
    kind: "text",
    field: "birthDate",
    format: "date",
    label: "Date de naissance",
    placeholder: "JJ/MM/AAAA",
    title: "Votre date de naissance ?",
    why: "Vous êtes le conducteur principal. L'âge fait partie des critères de tous les assureurs.",
  },
  autoLicense: {
    summary: "Permis B depuis",
    kind: "text",
    field: "licenseDate",
    format: "month",
    label: "Permis B obtenu en",
    placeholder: "MM/AAAA",
    title: "Depuis quand avez-vous le permis ?",
    why: "L'ancienneté du permis est demandée par tous les assureurs. Le mois et l'année suffisent.",
  },
  autoCrm: {
    summary: "Bonus-malus",
    kind: "pickOrType",
    field: "crm",
    options: COMMON_CRMS,
    format: "crm",
    inputLabel: "Autre coefficient",
    placeholder: "Ex. 0,76",
    hint: "Il figure sur votre relevé d'information ou votre avis d'échéance.",
    title: "Quel est votre bonus-malus ?",
    why: "Le coefficient de réduction-majoration (CRM) récompense les années sans accident responsable.",
  },
  autoInsurance: {
    summary: "Situation d'assurance",
    kind: "choice",
    field: "insuranceStatus",
    options: INSURANCE_STATUSES,
    title: "Êtes-vous assuré aujourd'hui ?",
    why: "Votre situation d'assurance actuelle oriente vers les assureurs qui acceptent votre profil.",
  },
  autoUsage: {
    summary: "Usage",
    kind: "choice",
    field: "usage",
    options: USAGES,
    title: "À quoi vous sert-elle ?",
    why: "Les trajets domicile–travail ou professionnels augmentent le temps passé sur la route.",
  },
  autoPostal: {
    summary: "Code postal",
    kind: "postal",
    title: "Où est-elle garée ?",
    why: "Le code postal du lieu de stationnement : le risque de vol et d'accident varie selon la zone.",
  },
  autoExtras: {
    summary: "Informations complémentaires",
    kind: "extras",
    title: "Vos offres sont presque prêtes",
    why: "Ces précisions sont facultatives : elles aident votre conseiller à confirmer le tarif plus vite.",
  },
}

/** Fields a screen answers, checked before moving on. */
export function autoScreenFields(screen: AutoScreen): readonly AutoField[] {
  switch (screen.kind) {
    case "brand":
      return ["brand"]
    case "model":
      return ["model"]
    case "choice":
    case "text":
    case "pickOrType":
      return [screen.field]
    case "extras":
      return ["plate", "mileage", "parking", "driverCount", "startDate"]
    case "postal":
      return []
  }
}

export function autoScreenTitle(screen: AutoScreen, auto: AutoForm): string {
  return typeof screen.title === "function" ? screen.title(auto) : screen.title
}

/** The answer as shown in the summary line of an answered question. */
export function autoAnswerText(screen: AutoScreen, auto: AutoForm, postalCode: string): string {
  switch (screen.kind) {
    case "brand":
      return auto.brand
    case "model":
      return auto.model
    case "choice":
      return optionLabel(screen.options, auto[screen.field])
    case "pickOrType":
      return screen.format === "power" ? `${auto.fiscalPower} CV` : auto.crm
    case "text":
      return auto[screen.field]
    case "postal":
      return postalCode
    case "extras": {
      const filled = autoScreenFields(screen).filter((field) => auto[field] !== "").length
      return filled === 0 ? "Aucune" : filled === 1 ? "1 précision" : `${filled} précisions`
    }
  }
}

/** Typed answers whose format is complete (a full date, a 4-digit year…): the next question can follow. */
export function autoTypingDone(format: "year" | "date" | "month" | "power" | "crm", value: string): boolean {
  switch (format) {
    case "year":
      return /^\d{4}$/.test(value)
    case "date":
      return /^\d{2}\/\d{2}\/\d{4}$/.test(value)
    case "month":
      return /^\d{2}\/\d{4}$/.test(value)
    case "crm":
      return /^\d,\d{2}$/.test(value)
    case "power":
      return false
  }
}
