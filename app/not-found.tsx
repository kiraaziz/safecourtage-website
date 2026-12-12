import type { Metadata } from "next"
import { Header } from "@/components/global/Header"
import { Footer } from "@/components/global/Footer"
import { NotFoundContent } from "@/features/not-found/NotFoundContent"

export const metadata: Metadata = {
  title: "Page introuvable – Safe Courtage",
  robots: { index: false, follow: false },
}

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main>
        <NotFoundContent />
      </main>
      <Footer />
    </>
  )
}
