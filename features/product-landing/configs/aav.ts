import { Clock, Headset, PiggyBank, Shield, UserRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const aavLanding: LandingConfig = {
  productType: "sante",
  breadcrumb: "Assurance accident de la vie",
  meta: {
    title: "Assurance accident de la vie (AAV) : devis gratuit | Safe Courtage",
    description:
      "Protégez-vous contre les accidents de la vie courante : chute, brûlure, accident de sport, intoxication. Capital invalidité et décès. Devis gratuit, sans engagement.",
  },
  hero: {
    titleStart: "Accident de la vie :",
    titleAccent: "un capital si votre vie bascule",
    bullets: ["Capital si invalidité permanente ≥ 30 %", "Couvre les accidents du quotidien non pris en charge"],
    pickerLabel: "Je compare pour",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules d'assurance accident de la vie." },
    { icon: PiggyBank, title: "Dès 10 €/mois", text: "pour un capital invalidité garanti en cas d'accident grave." },
    { icon: Headset, title: "Conseiller dédié", text: "pour dimensionner le capital selon vos besoins et charges." },
  ],
  prices: {
    title: "Combien coûte une GAV (Garantie Accidents de la Vie) en 2025 ?",
    intro:
      "Le tarif d'une AAV/GAV dépend de l'âge, du capital garanti et du seuil de prise en charge. Tarifs indicatifs.",
    rowHeader: "Profil",
    reference: { beneficiaries: "moi", regimeSocial: "general", age: 35 },
    rows: [
      { label: "Adulte seul 30 ans", beneficiaries: "moi", regimeSocial: "general", age: 30 },
      { label: "Adulte seul 40 ans", beneficiaries: "moi", regimeSocial: "general", age: 40 },
      { label: "Couple 35 ans", beneficiaries: "couple", regimeSocial: "general", age: 35 },
      { label: "Famille avec enfants", beneficiaries: "famille", regimeSocial: "general", age: 40 },
    ],
    note: "Tarifs simulés à titre indicatif. Le capital réel est personnalisé en fonction de votre situation.",
  },
  guarantees: {
    title: "Que couvre l'assurance accident de la vie ?",
    intro:
      "L'assurance accident de la vie (ou GAV) couvre les accidents survenant dans la sphère privée que les autres assurances ne couvrent pas.",
    examples: {
      soinsCourants: "Chutes, brûlures, intoxications, accidents de sport ou de bricolage",
      hospitalisation: "Invalidité permanente (IPP) dès 30 % : capital versé selon le taux d'atteinte",
      optique: "Décès accidentel : capital versé aux bénéficiaires désignés",
      dentaire: "Préjudices esthétiques, moraux et d'agrément (selon label GAV)",
    },
    note: "Le label GAV (établi par la FFSA) garantit un minimum de couverture standardisé. Vérifiez si le contrat est labelisé.",
  },
  profiles: {
    title: "Qui devrait souscrire une AAV ?",
    intro: "L'assurance accident de la vie est complémentaire à la mutuelle santé et à la prévoyance. Elle cible les accidents du quotidien.",
    items: [
      {
        icon: UserRound,
        title: "Actif sportif",
        text: "Sport, vélo, escalade, ski : les accidents de loisir sont fréquents et non couverts par la prévoyance pro.",
        beneficiaries: "moi",
        cta: "Comparer l'AAV",
      },
      {
        icon: UserRound,
        title: "Famille avec enfants",
        text: "Les enfants sont particulièrement exposés aux accidents domestiques. Une GAV famille couvre toute la famille.",
        beneficiaries: "famille",
        cta: "Comparer l'AAV",
      },
      {
        icon: Shield,
        title: "Artisan / Manuel",
        text: "Bricolage, jardinage, travaux : les risques d'accident physique sont élevés en dehors du cadre professionnel.",
        beneficiaries: "moi",
        cta: "Comparer l'AAV",
      },
      {
        icon: UserRound,
        title: "Senior actif",
        text: "Les chutes sont la 1ère cause d'hospitalisation après 65 ans. Un capital invalidité protège votre autonomie.",
        beneficiaries: "moi",
        cta: "Comparer l'AAV",
      },
    ],
  },
  steps: makeSteps(
    "Pour vous seul, en couple ou pour toute la famille.",
    "Votre âge, activités pratiquées et capital souhaité en cas d'invalidité.",
  ),
  sections: [
    {
      title: "AAV vs prévoyance : quelle différence ?",
      paragraphs: [
        "La prévoyance individuelle couvre les accidents et maladies survenant dans le cadre professionnel et verse des IJ en cas d'arrêt de travail. L'assurance accident de la vie (AAV/GAV) couvre spécifiquement les accidents survenus dans la sphère privée : domicile, sports de loisir, voyages hors travail.",
        "Les deux contrats sont complémentaires.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance habitation couvre-t-elle les accidents de la vie ?",
      a: [
        "Non. L'assurance habitation (MRH) couvre la responsabilité civile (dommages causés à autrui) et les dommages aux biens immobiliers. Elle ne couvre pas les accidents corporels que vous subissez vous-même. C'est le rôle de l'AAV.",
      ],
    },
    {
      q: "L'AAV couvre-t-elle les accidents de sport ?",
      a: [
        "Oui. Chutes à vélo, blessures de ski, accidents de sport de contact : l'AAV les prend en charge, à condition que l'activité sportive soit déclarée et que le sport ne soit pas exclu contractuellement (sports extrêmes, sports motorisés).",
      ],
    },
    {
      q: "À partir de quel taux d'invalidité l'AAV verse-t-elle un capital ?",
      a: [
        "La plupart des contrats labélisés GAV déclenchent la garantie invalidité à partir de 30 % d'IPP (Incapacité Permanente Partielle). Certains contrats premium abaissent ce seuil à 10 %. Le capital est proportionnel au taux d'invalidité.",
      ],
    },
  ],
  finalCta: {
    title: "Protégez-vous contre les accidents du quotidien.",
    text: "Comparez les assurances accident de la vie en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances AAV",
}
