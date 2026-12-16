import { Phone } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { Logo } from "@/components/global/Logo"
import { AdVisitBeacon } from "@/features/ad-guard/AdVisitBeacon"
import { CookieSettingsButton } from "@/features/consent/CookieSettingsButton"

/** Conversion layout for paid ad landing pages — logo, phone, no nav distractions. */
export default function LpLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Click-fraud monitoring: one report per ad visit, across the landing page and its quote funnel */}
      <AdVisitBeacon />
      <header className="sticky top-0 z-40 border-b border-border/50 bg-white/98 backdrop-blur-sm shadow-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
          <div className="shrink-0">
            <Logo className="h-9 sm:h-10" />
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-foreground/60 sm:block">
              Nos conseillers disponibles lun–ven 9h–18h
            </span>
            <a
              href="tel:0189711876"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary/15"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>01 89 71 18 76</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">{children}</main>

      <footer className="border-t border-border/50 bg-muted/40 py-6 text-center text-xs text-foreground/50">
        <div className="mx-auto max-w-6xl px-4">
          <p>
            © {new Date().getFullYear()} Safe Courtage · Courtier en assurance · Contrôlé par l'ACPR ·{" "}
            {/* New tab: legal info stays reachable without leaving the ad page */}
            <Link
              href="/mentions-legales"
              target="_blank"
              rel="noopener"
              className="hover:text-foreground/80 underline"
            >
              Mentions légales
            </Link>
            {" · "}
            <CookieSettingsButton className="cursor-pointer underline hover:text-foreground/80" />
          </p>
        </div>
      </footer>
    </div>
  )
}
