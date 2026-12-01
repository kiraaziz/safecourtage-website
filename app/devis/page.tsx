import { Clock, ShieldCheck, Users } from "lucide-react"
import type { Metadata } from "next"
import { QuoteFunnel } from "@/features/quote-funnel/QuoteFunnel"
import { isInsuranceType } from "@/lib/quote/products"

export const metadata: Metadata = {
  title: "Devis assurance gratuit – Comparateur | Safe Courtage",
  description:
    "Comparez en 2 minutes nos formules santé, auto, habitation et RC Pro. Estimation indicative immédiate, confirmée par un conseiller Safe Courtage.",
}

const TRUST_POINTS = [
  { icon: Clock, label: "2 minutes" },
  { icon: ShieldCheck, label: "100% gratuit" },
  { icon: Users, label: "Conseiller dédié" },
] as const

export default async function DevisPage({ searchParams }: PageProps<"/devis">) {
  const { type } = await searchParams
  const initialType = isInsuranceType(type) ? type : "sante"

  return (
    // Exactly one viewport tall (the sticky header overlaps the top padding):
    // the funnel is visible immediately and each step fits without page scroll.
    <div className="-mt-18 flex h-dvh flex-col bg-linear-to-b from-lavender via-white to-white pt-18 sm:-mt-20 sm:pt-20">
      <section className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col px-3 py-3 sm:justify-center sm:px-6 sm:py-4">
        <div className="sr-only shrink-0 sm:not-sr-only sm:mb-3 sm:flex sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">Comparez et économisez</h1>
          <ul className="hidden items-center gap-5 sm:flex">
            {TRUST_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5 text-sm font-medium text-navy">
                <Icon className="size-4 text-success" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <QuoteFunnel initialType={initialType} className="min-h-0" />
      </section>
    </div>
  )
}
