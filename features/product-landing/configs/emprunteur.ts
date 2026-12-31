import { Castle, Clock, Headset, Home, KeyRound, Repeat, Scale } from "lucide-react"
import { estimateLoanInsurance, formatEuro, formatMonthly, type LoanAnswers } from "@/lib/emprunteur/estimate"
import { type LandingConfig, makeSteps, type SimulatorShowcase } from "../types"

/** A new loan, priced by the quick estimator (the same figures the visitor gets). */
function example(age: number, amount: number, years: number, borrowers: LoanAnswers["borrowers"] = "seul") {
  return estimateLoanInsurance({ situation: "nouveau", borrowers, age, coAge: borrowers === "deux" ? age : 0, amount, years })
}

const HERO_EXAMPLE = example(35, 200_000, 20)

const emprunteurShowcase: SimulatorShowcase = {
  coverage: "levels",
  advisorLine: "Un conseiller confirme votre tarif",
  heroCard: {
    caption: "Exemple · 35 ans, 200 000 € sur 20 ans",
    label: "Votre assurance à partir de",
    value: `${formatMonthly(HERO_EXAMPLE.monthly)} / mois`,
    rows: [
      { label: "Coût sur 20 ans", value: formatEuro(HERO_EXAMPLE.totalCost) },
      { label: "Garanties", value: "Décès, PTIA, IPT, ITT" },
      { label: "Profil", value: "Non-fumeur" },
    ],
  },
  table: {
    highlight: 0,
    columns: ["200 000 € sur 20 ans", "Coût total", "300 000 € sur 25 ans", "Coût total"],
    rows: [25, 30, 35, 40, 45, 50, 55].map((age) => {
      const small = example(age, 200_000, 20)
      const large = example(age, 300_000, 25)
      return {
        label: `${age} ans`,
        values: [
          `${formatMonthly(small.monthly)} / mois`,
          formatEuro(small.totalCost),
          `${formatMonthly(large.monthly)} / mois`,
          formatEuro(large.totalCost),
        ],
      }
    }),
  },
}

export const emprunteurLanding: LandingConfig = {
  productType: "emprunteur",
  breadcrumb: "Assurance emprunteur",
  meta: {
    title: "Comparateur assurance emprunteur : changez à tout moment",
    description:
      "Comparez 3 formules d'assurance de prêt immobilier aux garanties équivalentes à celles exigées par votre banque. Changement possible à tout moment grâce à la loi Lemoine.",
  },
  hero: {
    titleStart: "Assurance emprunteur :",
    titleAccent: "payez moins pour les mêmes garanties",
    bullets: [
      "Changez d'assurance de prêt à tout moment grâce à la loi Lemoine",
      "Des garanties équivalentes à celles exigées par votre banque",
    ],
    pickerLabel: "Mon projet",
  },
  stats: [
    { icon: Clock, title: "2 minutes", text: "pour comparer 3 formules selon votre âge et votre projet." },
    { icon: Scale, title: "Équivalence vérifiée", text: "nous comparons vos garanties aux exigences de votre banque." },
    { icon: Headset, title: "Un conseiller dédié", text: "pour monter le dossier de substitution auprès de la banque." },
  ],
  prices: {
    title: "Combien coûte une assurance emprunteur ?",
    intro:
      "Le coût dépend surtout de l'âge, de la situation professionnelle et des garanties exigées par la banque. Voici des estimations pour un emprunteur seul, calculées avec notre simulateur.",
    rowHeader: "Âge",
    reference: { beneficiaries: "residence-principale", regimeSocial: "salarie", age: 35 },
    rows: [25, 30, 35, 40, 45, 50, 55].map((age) => ({ label: `${age} ans`, age })),
    note: "Exemples tarifaires fictifs : emprunteur seul non-fumeur, prêt assuré à 100 %, garanties décès, PTIA, IPT et ITT. Calculés avec les taux moyens du marché observés en 2026 ; le tarif réel dépend de votre santé, de votre profession et des garanties exigées par votre banque.",
  },
  guarantees: {
    title: "Quelles garanties pour une assurance de prêt ?",
    intro:
      "Votre banque fixe les garanties qu'elle exige selon votre projet et votre profil. Votre contrat doit offrir un niveau de protection au moins équivalent pour être accepté.",
    examples: {
      decesPtia: "Remboursement du capital restant dû en cas de décès ou de perte totale et irréversible d'autonomie",
      invalidite: "Prise en charge des échéances en cas d'invalidité permanente, totale (IPT) ou partielle (IPP)",
      incapacite: "Prise en charge des échéances pendant un arrêt de travail, après le délai de franchise",
      perteEmploi: "Garantie optionnelle : prise en charge partielle des échéances en cas de chômage",
    },
    note: "Décès et PTIA sont exigés pour tout prêt immobilier ; IPT, IPP et ITT le sont généralement pour une résidence principale.",
  },
  profiles: {
    title: "Quelle assurance emprunteur selon votre projet ?",
    intro: "Les garanties exigées par la banque varient selon l'usage du bien financé.",
    items: [
      {
        icon: Home,
        title: "Résidence principale",
        text: "La banque exige généralement décès, PTIA, invalidité et incapacité. Comparez les franchises et les exclusions, pas seulement le prix.",
        beneficiaries: "residence-principale",
        cta: "Assurer mon prêt",
      },
      {
        icon: Castle,
        title: "Résidence secondaire",
        text: "Les exigences sont proches de celles d'une résidence principale : vérifiez la quotité demandée pour chaque emprunteur.",
        beneficiaries: "residence-secondaire",
        cta: "Assurer mon prêt",
      },
      {
        icon: KeyRound,
        title: "Investissement locatif",
        text: "La banque se contente souvent des garanties décès et PTIA, ce qui permet d'alléger le coût de l'assurance.",
        beneficiaries: "investissement-locatif",
        cta: "Assurer mon investissement",
      },
      {
        icon: Repeat,
        title: "Changer d'assurance",
        text: "Depuis la loi Lemoine, vous pouvez changer d'assurance à tout moment, sans frais, si les garanties sont équivalentes.",
        beneficiaries: "changement",
        cta: "Changer d'assurance",
      },
    ],
  },
  steps: makeSteps(
    "Résidence principale, secondaire, investissement locatif ou changement d'assurance.",
    "Année de naissance, situation professionnelle et garanties exigées par votre banque.",
  ),
  sections: [
    {
      title: "Safe Courtage, votre courtier en assurance emprunteur",
      paragraphs: [
        "L'assurance emprunteur représente une part importante du coût total d'un crédit immobilier. En tant que courtier indépendant, Safe Courtage compare les contrats de ses partenaires pour vous proposer des garanties équivalentes à celles exigées par votre banque, à un tarif ajusté à votre profil.",
        "Votre conseiller vérifie l'équivalence des garanties, prépare le dossier et vous accompagne dans la demande de substitution auprès de votre banque.",
      ],
    },
    {
      title: "Contrat groupe ou délégation d'assurance ?",
      paragraphs: [
        "Le contrat groupe est celui proposé par votre banque : il mutualise les risques entre tous ses emprunteurs, avec un tarif identique quel que soit le profil.",
        "La délégation d'assurance consiste à choisir un contrat individuel auprès d'un autre assureur. Le tarif est calculé selon votre profil réel, ce qui peut être nettement plus avantageux, notamment pour les emprunteurs jeunes, non-fumeurs ou exerçant une profession peu exposée.",
        "La banque ne peut pas refuser une délégation si les garanties sont équivalentes à celles qu'elle exige, ni modifier le taux de votre crédit en contrepartie.",
      ],
    },
    {
      title: "Ce que la loi Lemoine a changé",
      paragraphs: [
        "Depuis 2022, la loi Lemoine permet de changer d'assurance emprunteur à tout moment, sans frais ni pénalités, et non plus seulement à la date anniversaire du contrat.",
        "Elle a également supprimé le questionnaire de santé pour les prêts dont la part assurée ne dépasse pas 200 000 € par personne et dont le remboursement se termine avant les 60 ans de l'emprunteur.",
        "Enfin, le droit à l'oubli a été ramené à 5 ans après la fin du protocole thérapeutique pour les anciens malades d'un cancer ou d'une hépatite C.",
      ],
    },
  ],
  faq: [
    {
      q: "L'assurance emprunteur est-elle obligatoire ?",
      a: [
        "Aucune loi ne l'impose, mais en pratique les banques conditionnent l'octroi d'un prêt immobilier à la souscription d'une assurance couvrant au minimum le décès et la perte totale et irréversible d'autonomie.",
      ],
    },
    {
      q: "Peut-on changer d'assurance de prêt en cours de crédit ?",
      a: [
        "Oui. Depuis la loi Lemoine, vous pouvez résilier votre assurance emprunteur à tout moment et la remplacer par un contrat offrant des garanties équivalentes. La banque doit vous répondre dans un délai de 10 jours ouvrés et motiver tout refus.",
      ],
    },
    {
      q: "Qu'est-ce que l'équivalence de garanties ?",
      a: [
        "Votre banque remet une fiche standardisée d'information listant les critères qu'elle exige, choisis parmi une liste commune à tous les établissements. Le nouveau contrat doit offrir un niveau de garantie au moins équivalent sur chacun de ces critères pour être accepté.",
      ],
    },
    {
      q: "Qu'est-ce que la quotité d'assurance ?",
      a: [
        "La quotité correspond à la part du prêt couverte pour chaque emprunteur. Pour un prêt à deux, elle doit atteindre au moins 100 % au total, par exemple 50 % / 50 % ou 100 % / 100 % pour une protection maximale de chacun.",
      ],
    },
    {
      q: "Faut-il remplir un questionnaire de santé ?",
      a: [
        "Pas toujours. Depuis la loi Lemoine, il est supprimé lorsque la part assurée ne dépasse pas 200 000 € par personne et que le prêt prend fin avant vos 60 ans. Dans les autres cas, l'assureur peut le demander pour évaluer le risque.",
      ],
    },
    {
      q: "Que faire en cas de risque de santé aggravé ?",
      a: [
        "La convention AERAS facilite l'accès à l'assurance et au crédit pour les personnes présentant un risque de santé aggravé. Votre conseiller peut vous orienter vers les assureurs les plus adaptés à votre situation.",
      ],
    },
  ],
  finalCta: { title: "Prêt à alléger le coût de votre crédit ?", text: "Estimez votre assurance de prêt en 30 secondes, gratuitement et sans engagement." },
  ctaLabel: "Estimer mon assurance de prêt",
  quoteUrl: "/simulateur-emprunteur",
  showcase: emprunteurShowcase,
}
