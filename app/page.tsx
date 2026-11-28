import { Hero } from "@/components/Home/Hero"
import { ValueServices } from "@/components/Home/ValueServices"
import { BrokerTeam } from "@/components/Home/BrokerTeam"
import { Header } from "@/components/global/Header"
import { CustomSolutions } from "@/components/Home/CustomSolutions"
import { Discount } from "@/components/Home/Discount"
import { Testimonials } from "@/components/Home/Testimonials"
import { Footer } from "@/components/global/Footer"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueServices />
        <BrokerTeam />
        <CustomSolutions />
        <Discount />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}