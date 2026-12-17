import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Inter } from "next/font/google"
import { MotionProvider } from "@/components/global/MotionProvider"
import { AttributionCapture } from "@/features/attribution/AttributionCapture"
import { CookieConsent } from "@/features/consent/CookieConsent"
import { ConsentDefaults, GoogleTag } from "@/features/consent/GoogleTag"
import { BASE_OPEN_GRAPH } from "@/lib/seo"
import { SITE } from "@/lib/site"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
})

/** Display face for headings: rounded, characterful grotesque — the "Feuille" voice. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap"
})

const DEFAULT_TITLE = "Safe Courtage · Courtier en assurance : mutuelle, auto, habitation, emprunteur"
const DEFAULT_DESCRIPTION =
  "Cabinet de courtage en assurance : comparez mutuelle santé, assurance auto, habitation, emprunteur et prévoyance, et recevez un devis gratuit en 2 minutes."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    // Page titles carry no brand of their own; the template adds it once.
    template: `%s | ${SITE.name}`
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: { ...BASE_OPEN_GRAPH, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  icons: { icon: "/brand/safe-courtage-logo.png" }
}

export const viewport: Viewport = {
  themeColor: "#FBF9FF"
}

/** Shell only: the `(site)` and `(funnel)` route groups bring their own header/footer. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${bricolage.variable} h-full antialiased`}>
      <head>
        <ConsentDefaults />
      </head>
      <body className="min-h-full flex flex-col">
        <AttributionCapture />
        <MotionProvider>
          {children}
          <CookieConsent />
        </MotionProvider>
        <GoogleTag />
      </body>
    </html>
  )
}
