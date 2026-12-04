import { Phone } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

/**
 * Distraction-free comparator shell: logo + help line only, no navigation or footer,
 * so the visitor's attention stays on the questions.
 */
export default function FunnelLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
          <Link href="/" className="shrink-0" aria-label="Safe Courtage – retour à l'accueil">
            {/* biome-ignore lint/performance/noImgElement: same remote logo as the site header (no remotePatterns configured) */}
            <img
              src="https://safecourtage.fr/wp-content/uploads/2023/01/logo-2.png"
              alt="Safe Courtage"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>
          <a
            href="tel:0189711876"
            className="flex items-center gap-2 rounded-full px-2 py-1.5 text-sm transition-colors hover:bg-lavender"
          >
            <span className="hidden text-slate-text sm:inline">Besoin d'aide ?</span>
            <Phone className="size-4 text-violet" aria-hidden />
            <span className="font-semibold text-violet">01 89 71 18 76</span>
          </a>
        </div>
      </header>
      <main className="flex flex-1 flex-col bg-white">{children}</main>
    </>
  )
}
