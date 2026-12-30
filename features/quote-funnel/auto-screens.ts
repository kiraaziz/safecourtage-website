/**
 * The car quote questions, grouped into three step pages (`AUTO_SECTION_ITEMS`).
 * Pure data — the funnel hook validates the listed fields, `AutoQuestion` renders the question.
 */

import { type AutoForm, autoVehicleText, bonusText, INSURED, LICENSE_SENIORITIES, optionLabel } from "@/lib/quote/auto"
import type { AutoItemId, AutoQuestionId } from "./questions"

type Option = { readonly value: string; readonly label: string; readonly description?: string }
export type AutoField = keyof AutoForm

type Copy = {
  title: string
  why: string
  /** Name of the answer in its summary line, once answered. */
  summary: string
}

export type AutoScreen = Copy &
  (
    /** The plate, or the make and model. */
    | { kind: "vehicle" }
    /** One tap answers and moves on. */
    | { kind: "choice"; field: AutoField; options: readonly Option[] }
    | { kind: "age" }
    | { kind: "postal" }
    /** The bonus-malus coefficient, typed. */
    | { kind: "bonus" }
  )

/** Title and explanation of each car step page. */
export const AUTO_SECTIONS: Record<AutoQuestionId, { title: string; why: string }> = {
  autoVehicle: {
    title: "Votre véhicule",
    why: "L'immatriculation, la marque et le modèle permettent de retrouver le véhicule exact chez les assureurs.",
  },
  autoDriver: {
    title: "Le conducteur principal",
    why: "Le lieu de stationnement, l'âge et l'expérience de conduite font partie des critères de tous les assureurs.",
  },
  autoHistory: {
    title: "Votre historique d'assurance",
    why: "Votre bonus-malus et votre situation actuelle orientent vers les assureurs qui acceptent votre profil.",
  },
}

export const AUTO_SCREENS: Record<AutoItemId, AutoScreen> = {
  autoCar: {
    kind: "vehicle",
    summary: "Véhicule",
    title: "Quel véhicule souhaitez-vous assurer ?",
    why: "Tout figure sur la carte grise : immatriculation en rubrique A, marque en D.1, modèle en D.3.",
  },
  autoPostal: {
    kind: "postal",
    summary: "Code postal",
    title: "Quel est votre code postal ?",
    why: "Celui du lieu où dort la voiture : le risque de vol et d'accident varie selon la zone.",
  },
  autoAge: {
    kind: "age",
    summary: "Âge",
    title: "Quel âge avez-vous ?",
    why: "Vous êtes le conducteur principal du véhicule.",
  },
  autoLicense: {
    kind: "choice",
    field: "licenseSeniority",
    options: LICENSE_SENIORITIES,
    summary: "Permis depuis",
    title: "Depuis combien de temps avez-vous le permis ?",
    why: "Avec moins de 3 ans de permis, vous êtes considéré comme jeune conducteur.",
  },
  autoBonus: {
    kind: "bonus",
    summary: "Bonus-malus",
    title: "Quel est votre bonus-malus ?",
    why: "C'est le coefficient de réduction-majoration indiqué sur votre relevé d'information ou votre avis d'échéance : 0,50 au bonus maximal, 1,00 sans bonus.",
  },
  autoInsured: {
    kind: "choice",
    field: "insured",
    options: INSURED,
    summary: "Assuré actuellement",
    title: "Êtes-vous actuellement assuré ?",
    why: "Pour votre voiture actuelle, ou une précédente.",
  },
}

/** Fields a screen answers, checked before moving on. */
export function autoScreenFields(screen: AutoScreen): readonly AutoField[] {
  switch (screen.kind) {
    case "vehicle":
      return ["plate", "brand", "model"]
    case "choice":
      return [screen.field]
    case "age":
      return ["age"]
    case "bonus":
      return ["bonus"]
    case "postal":
      return []
  }
}

/** The answer as shown in the summary line of an answered question. */
export function autoAnswerText(screen: AutoScreen, auto: AutoForm, postalCode: string): string {
  switch (screen.kind) {
    case "vehicle":
      return autoVehicleText(auto)
    case "choice":
      return optionLabel(screen.options, auto[screen.field])
    case "age":
      return `${auto.age} ans`
    case "bonus":
      return bonusText(auto.bonus)
    case "postal":
      return postalCode
  }
}
