import type { ReactNode } from "react"
import { Footer } from "@/components/global/Footer"
import { Header } from "@/components/global/Header"

/** Marketing pages: full navigation header and footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
