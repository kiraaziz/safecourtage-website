/**
 * The car quote questions, grouped into three step pages (`AUTO_SECTION_ITEMS`).
 * Pure data — the funnel hook validates the listed fields, `AutoQuestion` renders the question.
 */

import { type AutoForm, INSURED, LICENSE_SENIORITIES } from "@/lib/quote/auto"
import type { AutoItemId, AutoQuestionId } from "./questions"

type Option = { readonly value: string; readonly label: string; readonly description?: string }
export type AutoField = keyof AutoForm

type Copy = {
  title: string
  why: string
}

export type AutoScreen = Copy &
  (
    /** Big cards with an icon: one tap answers and moves on to the next page. */
    | { kind: "category" }
    /** The plate, make and model. */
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
  autoCategory: {
    title: "Votre type de véhicule",
    why: "Le type de véhicule pèse sur le prix : une citadine coûte moins cher à assurer qu'un SUV ou une sportive.",
  },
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
  autoType: {
    kind: "category",
    title: "Quel type de véhicule souhaitez-vous assurer ?",
    why: "Le type de véhicule pèse sur le prix : une citadine coûte moins cher à assurer qu'un SUV ou une sportive.",
  },
  autoCar: {
    kind: "vehicle",
    title: "Quel est votre véhicule ?",
    why: "L'immatriculation suffit à retrouver le véhicule ; sans elle, la marque et le modèle font l'affaire. Tout figure sur la carte grise (rubriques A, D.1 et D.3).",
  },
  autoPostal: {
    kind: "postal",
    title: "Quel est votre code postal ?",
    why: "Celui du lieu où dort la voiture : le risque de vol et d'accident varie selon la zone.",
  },
  autoAge: {
    kind: "age",
    title: "Quel âge avez-vous ?",
    why: "Vous êtes le conducteur principal du véhicule.",
  },
  autoLicense: {
    kind: "choice",
    field: "licenseSeniority",
    options: LICENSE_SENIORITIES,
    title: "Depuis combien de temps avez-vous le permis ?",
    why: "Avec moins de 3 ans de permis, vous êtes considéré comme jeune conducteur.",
  },
  autoBonus: {
    kind: "bonus",
    title: "Quel est votre bonus-malus ?",
    why: "C'est le coefficient de réduction-majoration indiqué sur votre relevé d'information ou votre avis d'échéance : 0,50 au bonus maximal, 1,00 sans bonus.",
  },
  autoInsured: {
    kind: "choice",
    field: "insured",
    options: INSURED,
    title: "Êtes-vous actuellement assuré ?",
    why: "Pour votre voiture actuelle, ou une précédente.",
  },
}

/** Fields a screen answers, checked before moving on. */
export function autoScreenFields(screen: AutoScreen): readonly AutoField[] {
  switch (screen.kind) {
    case "category":
      return ["category"]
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
