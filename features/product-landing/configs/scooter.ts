import { Bike, Clock, Headset, PiggyBank, Shield } from "lucide-react"
import { type LandingConfig, makeSteps } from "../types"

export const scooterLanding: LandingConfig = {
  productType: "moto",
  breadcrumb: "Assurance scooter",
  meta: {
    title: "Assurance scooter 125 et maxi-scooter : devis gratuit | Safe Courtage",
    description:
      "Comparez 3 formules d'assurance scooter : scooter 125 cc accessible avec le permis B, maxi-scooter et grand scooter. Tarif indicatif immédiat, gratuit et sans engagement.",
  },
  hero: {
    titleStart: "Assurance scooter :",
    titleAccent: "comparez et roulez sans mauvaise surprise",
    bullets: ["Scooter 125 cc, maxi-scooter : toutes cylindrées couvertes", "Devis personnalisé en 2 minutes"],
    pickerLabel: "Mon scooter",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules adaptées à votre scooter." },
    { icon: PiggyBank, title: "Tarif adapté", text: "selon la cylindrée, votre permis et votre profil conducteur." },
    { icon: Headset, title: "Conseiller spécialisé", text: "pour confirmer votre tarif et gérer la résiliation." },
  ],
  prices: {
    title: "Combien coûte une assurance scooter en 2025 ?",
    intro:
      "Le tarif d'un scooter 125 est généralement inférieur à celui d'une moto, mais varie selon le profil et les garanties.",
    rowHeader: "Profil conducteur",
    reference: { beneficiaries: "scooter-125", regimeSocial: "experimente", age: 30 },
    rows: [
      { label: "Débutant (permis B + formation)", beneficiaries: "scooter-125", regimeSocial: "debutant", age: 20 },
      { label: "Conducteur expérimenté 125", beneficiaries: "scooter-125", regimeSocial: "experimente", age: 35 },
      { label: "Maxi-scooter expérimenté", beneficiaries: "scooter", regimeSocial: "experimente", age: 40 },
      { label: "Bonus maximal", beneficiaries: "scooter-125", regimeSocial: "bonus-max", age: 45 },
    ],
    note: "Tarifs simulés à titre indicatif, confirmés par un conseiller avant toute souscription.",
  },
  guarantees: {
    title: "Quelles garanties pour votre scooter ?",
    intro:
      "Comme tout deux-roues, le scooter doit être assuré en RC. Les garanties complémentaires protègent votre véhicule contre le vol, les dommages et les pannes.",
    examples: {
      rc: "Obligatoire : dommages matériels et corporels causés aux tiers",
      volIncendie: "Vol, tentative de vol, incendie du scooter",
      dommages: "Dommages matériels à votre scooter en accident responsable",
      equipements: "Casque, veste, gants et bottes homologués",
    },
  },
  profiles: {
    title: "Quelle formule selon votre usage ?",
    intro: "Scooter urbain ou maxi-scooter longue distance ? La formule idéale dépend de votre usage quotidien.",
    items: [
      {
        icon: Bike,
        title: "Scooter 125 urbain",
        text: "Pour les trajets domicile-travail en ville : privilégiez la garantie vol et une assistance 0 km.",
        beneficiaries: "scooter-125",
        cta: "Assurer mon scooter 125",
      },
      {
        icon: Bike,
        title: "Maxi-scooter",
        text: "Un maxi-scooter > 125 cc vaut souvent plus de 5 000 € : une couverture tous risques est recommandée.",
        beneficiaries: "scooter",
        cta: "Assurer mon maxi-scooter",
      },
      {
        icon: Bike,
        title: "Jeune conducteur 125",
        text: "Permis B + BSR ou formation 7h ? Les assureurs jeunes conducteurs proposent des tarifs spécifiques.",
        beneficiaries: "scooter-125",
        cta: "Assurer mon scooter",
      },
      {
        icon: Shield,
        title: "Cyclomoteur 50 cc",
        text: "Le 50 cc nécessite la RC obligatoire. Son tarif est bas mais vérifiez la couverture vol, fréquente en ville.",
        beneficiaries: "cyclomoteur",
        cta: "Assurer mon 50 cc",
      },
    ],
  },
  steps: makeSteps(
    "Type de scooter : 125 cc, maxi-scooter ou cyclomoteur 50 cc.",
    "Profil conducteur, permis détenu, code postal et garanties souhaitées.",
  ),
  sections: [],
  faq: [
    {
      q: "Peut-on conduire un scooter 125 avec le permis B ?",
      a: [
        "Oui, depuis le 1er janvier 2011, si vous avez votre permis B depuis au moins 2 ans. Vous devez suivre une formation de 7 heures en auto-école. Sans cette formation, vous êtes en infraction.",
      ],
    },
    {
      q: "Un scooter 125 peut-il rouler sur autoroute ?",
      a: [
        "Non. Les scooters 125 cc sont interdits sur autoroutes et routes à accès réglementé. En revanche, les maxi-scooters avec le permis A ou A2 y sont autorisés.",
      ],
    },
    {
      q: "Le vol de scooter est-il fréquent en ville ?",
      a: [
        "Oui, le scooter est l'un des véhicules les plus volés en milieu urbain. La garantie vol est fortement recommandée, et certains assureurs exigent un antivol de qualité pour maintenir cette garantie.",
      ],
    },
  ],
  finalCta: {
    title: "Assurez votre scooter au meilleur prix.",
    text: "Comparez nos formules en 2 minutes, gratuitement et sans engagement.",
  },
  ctaLabel: "Comparer les assurances scooter",
}
