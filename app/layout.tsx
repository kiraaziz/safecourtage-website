import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Inter } from "next/font/google"
import { MotionProvider } from "@/components/global/MotionProvider"
import { AttributionCapture } from "@/features/attribution/AttributionCapture"
import { CookieConsent } from "@/features/consent/CookieConsent"
import { ConsentDefaults, GoogleTag } from "@/features/consent/GoogleTag"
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

export const metadata: Metadata = {
  title: {
    default: "Safe Courtage · Courtier en assurance : mutuelle, auto, habitation, emprunteur",
    template: "%s · Safe Courtage"
  },
  description:
    "Cabinet de courtage en assurance : comparez mutuelle santé, assurance auto, habitation, emprunteur et prévoyance, et recevez un devis gratuit en 2 minutes.",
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
