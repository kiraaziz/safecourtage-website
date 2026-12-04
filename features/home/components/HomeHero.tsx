import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowRight, Car, HeartPulse, House, KeyRound, LayoutGrid, Umbrella } from "lucide-react"
import { cn } from "cn"
import { RatingBadge } from "@/components/marketing/RatingBadge"
import { SITE } from "@/lib/site"

type ProductTile = { label: string; detail: string; href: string; icon: LucideIcon; tint: string; dark?: boolean }

const PRODUCTS: readonly ProductTile[] = [
  { label: "Mutuelle santé", detail: "jusqu’à −30 %", href: "/mutuelle-sante", icon: HeartPulse, tint: "bg-lavender" },
  { label: "Habitation", detail: "jusqu’à −35 %", href: "/assurance-habitation", icon: House, tint: "bg-sun-soft" },
  { label: "Emprunteur", detail: "jusqu’à −60 %", href: "/assurance-emprunteur", icon: KeyRound, tint: "bg-navy-soft", dark: true },
  { label: "Auto & 2-roues", detail: "jusqu’à −25 %", href: "/assurance_auto", icon: Car, tint: "bg-mint" },
  { label: "Prévoyance", detail: "famille et revenus", href: "/assurance-prevoyance", icon: Umbrella, tint: "bg-blush" },
  { label: "Autre besoin", detail: "obsèques, animaux, voyage…", href: "/devis", icon: LayoutGrid, tint: "bg-white" },
]

/** Home hero: one promise and the product picker in the first screen. */
export function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="wash -mt-18 sm:-mt-20">
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 sm:pt-40 lg:px-10 lg:pb-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 id="home-title" className="max-w-[13ch] text-5xl leading-[0.96] font-extrabold sm:text-7xl lg:text-[5.5rem]">
            <span className="whitespace-nowrap">Assurez-vous</span> <span className="highlight">mieux</span>, payez moins.
          </h1>
          <div className="max-w-sm lg:pb-3">
            <p className="text-lg leading-relaxed text-slate-text">
              Un comparateur pour voir les prix, un courtier pour les négocier. {SITE.insurers}&nbsp;assureurs, un seul interlocuteur.
            </p>
            <RatingBadge className="mt-5" />
          </div>
        </div>

        <h2 className="mt-14 font-sans text-base font-bold tracking-normal">Que voulez-vous assurer&nbsp;?</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCTS.map(({ label, detail, href, icon: Icon, tint, dark }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "group relative flex h-44 flex-col justify-between rounded-[28px] border-[1.5px] p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(42_16_82/0.45)] motion-reduce:transform-none sm:h-48",
                  dark ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-[#c9b0ee]"
                )}
              >
                <span className={cn("leaf flex size-14 items-center justify-center", tint)}>
                  <Icon aria-hidden="true" className={cn("size-7", dark ? "text-sun" : "text-violet")} strokeWidth={1.8} />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-4 right-4 flex size-8 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5",
                    dark ? "bg-sun text-navy" : "bg-lavender text-violet"
                  )}
                >
                  <ArrowRight className="size-4" />
                </span>
                <span>
                  <span className="block font-display text-lg leading-tight font-extrabold tracking-tight sm:text-xl">{label}</span>
                  <span className={cn("text-sm", dark ? "text-[#d9c8f2]" : "text-slate-text")}>{detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
