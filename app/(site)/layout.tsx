import type { ReactNode } from "react"
import { Footer } from "@/components/global/Footer"
import { Header } from "@/components/global/Header"

/** Marketing pages: full navigation header and footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-cta focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-cta-foreground focus:shadow-lg"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  )
}
