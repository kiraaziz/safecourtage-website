import { AdvisorSection } from "@/components/marketing/AdvisorSection"
import { FinalCta } from "@/components/marketing/FinalCta"
import { HowItWorks } from "@/components/marketing/HowItWorks"
import { ProofBand } from "@/components/marketing/ProofBand"
import { Testimonials } from "@/components/marketing/Testimonials"
import { Guides } from "@/features/home/components/Guides"
import { HomeHero } from "@/features/home/components/HomeHero"
import { Savings } from "@/features/home/components/Savings"
import { WhyBroker } from "@/features/home/components/WhyBroker"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ProofBand />
      <WhyBroker />
      <Savings />
      <HowItWorks href="/devis" />
      <AdvisorSection
        title="Un conseiller qui vous connaît. Vraiment."
        text="Il suit votre dossier à chaque renouvellement, vous alerte quand une meilleure offre existe et vous accompagne en cas de sinistre."
        href="/devis"
        ctaLabel="Commencer mon devis"
        image={{ src: "/images/4.jpg", alt: "Signature d’un contrat d’assurance", width: 6240, height: 4160 }}
        quote={{ text: "La comparaison de mutuelles était bien plus facile que je ne l’imaginais.", author: "Nanna L." }}
      />
      <Testimonials />
      <Guides />
      <FinalCta
        title="Votre devis gratuit en 2 minutes."
        text="Sans engagement, et un conseiller pour confirmer votre tarif."
        href="/devis"
        ctaLabel="Comparer maintenant"
      />
    </>
  )
}
