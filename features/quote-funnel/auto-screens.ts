/**
 * The car quote screens: one question each, in the order of `AUTO_QUESTION_IDS`.
 * Pure data — the funnel hook validates the listed fields, `AutoQuestion` renders the screen.
 */

import {
  type AutoForm,
  BONUSES,
  CLAIMS,
  ENERGIES,
  FINANCINGS,
  FORMULAS,
  INSURED_HISTORY,
  MILEAGES,
  PARKINGS,
  TERMINATIONS,
  USAGES,
  YES_NO,
} from "@/lib/quote/auto"
import type { AutoQuestionId } from "./questions"

type Option = { readonly value: string; readonly label: string; readonly description?: string }
export type AutoField = keyof AutoForm

type Copy = {
  title: string | ((auto: AutoForm) => string)
  why: string
}

export type AutoScreen = Copy &
  (
    | { kind: "brand" }
    | { kind: "model" }
    /** One tap answers and moves on. `clearOnNo`: fields emptied when "non" is picked. */
    | { kind: "choice"; field: AutoField; options: readonly Option[]; cards?: boolean; clearOnNo?: readonly AutoField[] }
    | {
        kind: "text"
        field: AutoField
        format: "year" | "plate" | "date" | "month"
        label: string
        placeholder: string
        hint?: string
      }
    | { kind: "postal" }
    | { kind: "secondaryDates" }
  )

export const AUTO_SCREENS: Record<AutoQuestionId, AutoScreen> = {
  autoBrand: {
    kind: "brand",
    title: "Quelle est la marque de votre voiture ?",
    why: "Vous la trouvez en rubrique D.1 de la carte grise. Elle permet de retrouver le véhicule chez les assureurs.",
  },
  autoModel: {
    kind: "model",
    title: (auto) => (auto.brand ? `Quel modèle de ${auto.brand} ?` : "Quel est le modèle ?"),
    why: "Le modèle fait partie des premiers critères de prix chez tous les assureurs (rubrique D.3 de la carte grise).",
  },
  autoEnergy: {
    kind: "choice",
    field: "energy",
    options: ENERGIES,
    title: "Quelle est sa motorisation ?",
    why: "L'énergie change la valeur du véhicule et le coût des réparations.",
  },
  autoYear: {
    kind: "text",
    field: "firstRegistrationYear",
    format: "year",
    label: "Année de 1re mise en circulation",
    placeholder: "Ex. 2019",
    title: "De quelle année est-elle ?",
    why: "L'année figure en rubrique B de la carte grise. L'âge du véhicule compte, surtout en tous risques.",
  },
  autoPlate: {
    kind: "text",
    field: "plate",
    format: "plate",
    label: "Immatriculation (facultatif)",
    placeholder: "AB-123-CD",
    hint: "Pas sous la main ? Laissez vide et continuez.",
    title: "Quelle est sa plaque ?",
    why: "Avec la plaque, votre conseiller retrouve la version exacte du véhicule chez l'assureur.",
  },
  autoFinancing: {
    kind: "choice",
    field: "financing",
    options: FINANCINGS,
    title: "Comment l'avez-vous financée ?",
    why: "Un véhicule à crédit ou en location (LOA / LLD) doit souvent être assuré tous risques.",
  },
  autoUsage: {
    kind: "choice",
    field: "usage",
    options: USAGES,
    title: "À quoi vous sert-elle ?",
    why: "Les trajets domicile–travail ou professionnels augmentent le temps passé sur la route.",
  },
  autoMileage: {
    kind: "choice",
    field: "mileage",
    options: MILEAGES,
    title: "Combien de km par an ?",
    why: "Plus un véhicule roule, plus le risque d'accident est élevé. Une estimation suffit.",
  },
  autoParking: {
    kind: "choice",
    field: "parking",
    options: PARKINGS,
    title: "Où dort-elle la nuit ?",
    why: "Le lieu de stationnement la nuit joue sur le risque de vol et de dégradation.",
  },
  autoPostal: {
    kind: "postal",
    title: "Dans quelle commune ?",
    why: "Le code postal du lieu de stationnement : le risque de vol et d'accident varie selon la zone.",
  },
  autoBirth: {
    kind: "text",
    field: "birthDate",
    format: "date",
    label: "Date de naissance",
    placeholder: "JJ/MM/AAAA",
    title: "Votre date de naissance ?",
    why: "Vous êtes le conducteur principal. L'âge fait partie des critères de tous les assureurs.",
  },
  autoLicense: {
    kind: "text",
    field: "licenseDate",
    format: "month",
    label: "Permis B obtenu en",
    placeholder: "MM/AAAA",
    title: "Depuis quand avez-vous le permis ?",
    why: "L'ancienneté du permis est demandée par tous les assureurs. Le mois et l'année suffisent.",
  },
  autoBonus: {
    kind: "choice",
    field: "bonus",
    options: BONUSES,
    title: "Quel est votre bonus-malus ?",
    why: "Il figure sur votre relevé d'information ou votre avis d'échéance. Pas sûr ? « Je ne sais pas » convient.",
  },
  autoInsured: {
    kind: "choice",
    field: "insuredHistory",
    options: INSURED_HISTORY,
    title: "Assuré ces 3 dernières années ?",
    why: "Les assureurs regardent votre historique d'assurance auto sur 36 mois.",
  },
  autoClaims: {
    kind: "choice",
    field: "claims",
    options: CLAIMS,
    title: "Combien de sinistres en 3 ans ?",
    why: "Responsables ou non. Des réponses exactes évitent un tarif modifié ensuite.",
  },
  autoTermination: {
    kind: "choice",
    field: "termination",
    options: TERMINATIONS,
    title: "Un assureur vous a-t-il résilié ?",
    why: "Sur les 3 dernières années. Une résiliation oriente vers des assureurs qui acceptent ce profil.",
  },
  autoLicenseIssue: {
    kind: "choice",
    field: "licenseIssue",
    options: YES_NO,
    title: "Un retrait de permis en 5 ans ?",
    why: "Suspension ou annulation de permis : les assureurs le demandent pour proposer le bon contrat.",
  },
  autoSecondary: {
    kind: "choice",
    field: "secondaryDriver",
    options: YES_NO,
    clearOnNo: ["secondaryBirthDate", "secondaryLicenseDate"],
    title: "Un autre conducteur régulier ?",
    why: "Le déclarer le couvre en cas d'accident, et son profil peut changer le tarif.",
  },
  autoSecondaryDates: {
    kind: "secondaryDates",
    title: "Le conducteur secondaire",
    why: "Son âge et l'ancienneté de son permis comptent aussi dans le tarif.",
  },
  autoFormula: {
    kind: "choice",
    field: "formula",
    options: FORMULAS,
    title: "Quelle formule souhaitez-vous ?",
    why: "Vous pourrez encore ajuster les garanties et la franchise avec votre conseiller.",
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
      return [screen.field]
    case "secondaryDates":
      return ["secondaryBirthDate", "secondaryLicenseDate"]
    case "postal":
      return []
  }
}

export function autoScreenTitle(screen: AutoScreen, auto: AutoForm): string {
  return typeof screen.title === "function" ? screen.title(auto) : screen.title
}

/** Tap screens show "Continuer" only once answered (keyboard users, or coming back). */
export function autoShowsContinue(screen: AutoScreen, auto: AutoForm): boolean {
  return screen.kind !== "choice" || auto[screen.field] !== ""
}
