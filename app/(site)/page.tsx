import { Hero } from "@/components/Home/Hero"
import { ValueServices } from "@/components/Home/ValueServices"
import { BrokerTeam } from "@/components/Home/BrokerTeam"
import { Discount } from "@/components/Home/Discount"
import { Testimonials } from "@/components/Home/Testimonials"
import { Partners } from "@/components/Home/Partners"

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueServices />
      <BrokerTeam />
      <Partners />
      <Discount />
       <Testimonials />
    </>
  )
}