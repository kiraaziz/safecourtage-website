import type { Metadata } from "next"
import { Footer } from "@/components/global/Footer"
import { Header } from "@/components/global/Header"
import { NotFoundContent } from "@/features/not-found/NotFoundContent"

export const metadata: Metadata = {
  title: "Page introuvable",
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
