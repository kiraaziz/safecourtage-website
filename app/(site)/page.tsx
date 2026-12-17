import type { Metadata } from "next"
import { BrokerTeam } from "@/components/Home/BrokerTeam"
import { Discount } from "@/components/Home/Discount"
import { Hero } from "@/components/Home/Hero"
import { Partners } from "@/components/Home/Partners"
import { Testimonials } from "@/components/Home/Testimonials"
import { ValueServices } from "@/components/Home/ValueServices"

export const metadata: Metadata = { alternates: { canonical: "/" } }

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