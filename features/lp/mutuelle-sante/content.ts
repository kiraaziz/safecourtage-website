import { Baby, Heart, type LucideIcon, User, Users } from "lucide-react"
import { shared } from "@/lib/data/shared"
import { PRODUCTS } from "@/lib/quote/products"

/** The landing page's own quote funnel: no link back into the site, tracked as "lp-mutuelle-sante". */
const LP_QUOTE_PATH = "/lp/mutuelle-sante/devis"

export const QUOTE_HREF = LP_QUOTE_PATH

const PROFILE_ICONS: Record<string, LucideIcon> = { moi: User, couple: Heart, enfants: Baby, famille: Users }

/** One tap on a profile skips the first funnel question. */
export const PROFILES = PRODUCTS.sante.subject.options.map((option) => ({
  label: option.label,
  description: option.description,
  icon: PROFILE_ICONS[option.value] ?? User,
  href: `${LP_QUOTE_PATH}?beneficiaries=${option.value}`,
}))

export const STEPS = [
  { title: "Votre profil", text: "Qui assurer, votre âge, votre régime." },
  { title: "Vos offres", text: "Les tarifs de plusieurs assureurs comparés." },
  { title: "Un conseiller vous rappelle", text: "Il valide votre tarif et résilie l’ancien contrat." },
] as const

export const FAQ = [
  { q: "Puis-je changer de mutuelle à tout moment ?", a: "Oui, après un an de contrat. Nous faisons la résiliation pour vous." },
  { q: "Le service est-il gratuit ?", a: "Oui, gratuit et sans engagement. Les assureurs nous rémunèrent." },
  { q: "Combien de temps pour un devis ?", a: "2 minutes en ligne, puis un conseiller vous rappelle." },
  { q: "Retraité ou indépendant ?", a: "Oui : régime général, TNS, retraités et Alsace-Moselle." },
] as const

/** The source data repeats one quote; keep each quote once. */
export const TESTIMONIALS = shared.testimonials.filter(
  (item, index, all) => all.findIndex((other) => other.quote === item.quote) === index
)
