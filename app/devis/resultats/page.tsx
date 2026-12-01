import type { Metadata } from "next"
import { ComparatorResults } from "@/features/quote-funnel/ComparatorResults"

export const metadata: Metadata = {
  title: "Vos formules simulées | Safe Courtage",
  robots: { index: false, follow: false },
}

export default function ResultatsPage() {
  return (
    <div className="-mt-18 bg-linear-to-b from-lavender via-white to-white pt-18 sm:-mt-20 sm:pt-20">
      <section className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-8 lg:px-8">
        <ComparatorResults />
      </section>
    </div>
  )
}
