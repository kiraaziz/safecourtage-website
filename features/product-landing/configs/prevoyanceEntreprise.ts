import { Briefcase, Clock, Headset, PiggyBank, Shield, UsersRound } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const prevoyanceEntrepriseLanding: LandingConfig = {
  productType: "rcpro",
  breadcrumb: "Prévoyance entreprise",
  meta: {
    title: "Prévoyance entreprise : devis gratuit | Safe Courtage",
    description:
      "Mettez en place un contrat de prévoyance collective pour vos salariés : décès, incapacité de travail, invalidité. Avantages fiscaux pour l'employeur. Devis gratuit.",
  },
  hero: {
    titleStart: "Prévoyance entreprise :",
    titleAccent: "protégez vos salariés, fidélisez vos talents",
    bullets: ["Maintien de salaire, capital décès, rente invalidité", "Déductible fiscalement pour l'employeur"],
    pickerLabel: "Mon entreprise",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour estimer le coût d'une prévoyance collective selon l'effectif." },
    { icon: PiggyBank, title: "Déductible fiscal", text: "cotisations patronales déductibles du résultat imposable." },
    { icon: Headset, title: "Expert entreprise", text: "pour construire une offre prévoyance adaptée à votre secteur." },
  ],
  prices: {
    title: "Combien coûte une prévoyance entreprise en 2025 ?",
    intro:
      "Le tarif d'une prévoyance collective dépend du secteur, de l'effectif, de l'âge moyen et du niveau de garanties.",
    rowHeader: "Taille / Secteur",
    reference: { beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 35 },
    rows: [
      { label: "TPE services (1-5 salariés)", beneficiaries: "conseil", regimeSocial: "micro-entreprise", age: 33 },
      { label: "PME commerce (6-20 sal.)", beneficiaries: "commerce", regimeSocial: "eurl-sasu", age: 36 },
      { label: "BTP artisan (5-10 sal.)", beneficiaries: "batiment", regimeSocial: "sarl-sas", age: 38 },
      { label: "Cadres / PME tech", beneficiaries: "sante", regimeSocial: "profession-liberale", age: 35 },
    ],
    note: "Tarifs par salarié par mois, à titre indicatif. Les cadres bénéficient d'une couverture décès minimale obligatoire (CCN AGIRC).",
  },
  guarantees: {
    title: "Que couvre une prévoyance collective entreprise ?",
    intro:
      "Une prévoyance collective protège les salariés en cas d'incapacité, d'invalidité ou de décès, et complète les couvertures du régime social de base.",
    examples: {
      responsabiliteCivile: "Capital décès & PTIA versé aux bénéficiaires désignés",
      defenseJuridique: "Rente éducation ou conjoint en cas de décès d'un salarié avec famille",
      dommagesMateriels: "IJ incapacité temporaire : maintien de salaire pendant l'arrêt de travail",
      perteExploitation: "Rente invalidité : complément de revenus en cas d'IPT ou IPP reconnue",
    },
    note: "Les cadres ont une couverture décès minimale obligatoire égale à 1,5 % du salaire de l'ensemble des cadres.",
  },
  profiles: {
    title: "Quelle prévoyance collective selon votre entreprise ?",
    intro: "Les obligations varient selon le secteur et la convention collective applicable.",
    items: [
      {
        icon: Briefcase,
        title: "TPE de services",
        text: "Vérifiez les obligations de votre convention collective. Une prévoyance de base décès + ITT satisfait souvent les exigences minimales.",
        beneficiaries: "conseil",
        cta: "Comparer la prévoyance",
      },
      {
        icon: Briefcase,
        title: "BTP / Construction",
        text: "La CCN du BTP impose des garanties spécifiques (Pro BTP). Votre conseiller vérifie la conformité et cherche les meilleures conditions.",
        beneficiaries: "batiment",
        cta: "Comparer la prévoyance",
      },
      {
        icon: UsersRound,
        title: "Entreprise avec cadres",
        text: "La CCN AGIRC impose une prévoyance décès obligatoire pour les cadres. Un contrat sur mesure protège aussi les non-cadres.",
        beneficiaries: "sante",
        cta: "Comparer la prévoyance",
      },
      {
        icon: Shield,
        title: "Attractivité RH",
        text: "Une prévoyance renforcée (maintien à 90 % ou 100 % du salaire) est un vrai différenciateur dans les secteurs en tension.",
        beneficiaries: "commerce",
        cta: "Comparer la prévoyance",
      },
    ],
  },
  steps: makeSteps(
    "Taille de l'entreprise, convention collective et secteur d'activité.",
    "Effectif, masse salariale estimée et garanties prioritaires.",
  ),
  sections: [
    {
      title: "Prévoyance collective obligatoire pour les cadres",
      paragraphs: [
        "Toute entreprise qui emploie des cadres (au sens de la Convention Collective Nationale du 14 mars 1947 — AGIRC) est obligée de financer un contrat prévoyance décès à hauteur de 1,5 % de la tranche A de leur salaire.",
        "Cette obligation concerne même les entreprises de 1 seul cadre.",
      ],
    },
  ],
  faq: [
    {
      q: "La prévoyance collective est-elle obligatoire pour toutes les entreprises ?",
      a: [
        "Pas systématiquement. Seule la prévoyance décès pour les cadres est universellement obligatoire. Mais de nombreuses conventions collectives imposent des niveaux minimaux de prévoyance pour l'ensemble des salariés. Votre conseiller Safe Courtage identifie vos obligations légales et conventionnelles.",
      ],
    },
    {
      q: "Les cotisations prévoyance sont-elles déductibles ?",
      a: [
        "Oui. Les cotisations patronales à un contrat de prévoyance collective sont déductibles du résultat imposable de l'entreprise, dans la limite des plafonds légaux (Loi Fillon). Pour le salarié, la part patronale est exonérée de cotisations sociales dans les mêmes limites.",
      ],
    },
  ],
  finalCta: {
    title: "Protégez vos salariés avec la prévoyance qu'ils méritent.",
    text: "Obtenez un devis prévoyance entreprise en 2 minutes avec un conseiller Safe Courtage.",
  },
  ctaLabel: "Obtenir un devis prévoyance entreprise",
}
