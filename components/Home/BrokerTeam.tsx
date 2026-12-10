"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check, HeartHandshake, ShieldCheck, Users, FileText, type LucideIcon, ArrowRight } from "lucide-react"

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Check className="h-3 w-3" />
      </span>
      <span>{children}</span>
    </li>
  )
}

function ImageFrame({
  src,
  alt,
  icon: Icon,
  flip = false,
  className = "",
}: {
  src: string
  alt: string
  icon: LucideIcon
  flip?: boolean
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`group relative lg:col-span-2 ${className}`}
    >
      <div
        className={`absolute inset-0 rounded-4xl border-2 border-primary/30 translate-y-3 sm:translate-y-4 ${flip ? "-translate-x-3 sm:-translate-x-4" : "translate-x-3 sm:translate-x-4"
          }`}
      />
      <div
        className={`absolute -bottom-8 h-24 w-24 text-primary/40 bg-[radial-gradient(currentColor_1.5px,transparent_1.5px)] [background-size:14px_14px] ${flip ? "-right-6" : "-left-6"
          }`}
      />
      <div className="relative h-full w-full overflow-hidden rounded-4xl bg-primary/20">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
      </div>
    </motion.div>
  )
}

export function BrokerTeam() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 mt-10 space-y-24 lg:space-y-36">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center"
        >
          <h2 className="text-3xl font-semibold">
            Transformez Votre Assurance en <span className="text-primary">Atout Financier</span> avec Safe Courtage
          </h2>
          <div className="space-y-3 text-sm text-muted-foreground sm:text-base leading-relaxed">
            <p>
              Explorez nos services et découvrez comment{" "}
              <strong className="font-semibold text-foreground">Safe Courtage</strong> peut
              transformer l'assurance en un atout pour votre{" "}
              <span className="font-semibold text-primary">bien-être financier</span>.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Contactez-nous aujourd'hui</strong>{" "}
              pour discuter de vos besoins spécifiques et laissez-nous vous aider à trouver les{" "}
              <span className="font-semibold text-primary">solutions d'assurance</span> qui vous
              conviennent le mieux.
            </p>
          </div>
          <div className="pt-2">
            <Link href={"devis"} className="mt-2 text-foreground/60 hover:text-foreground flex items-center justify-start gap-1 hover:gap-2.5 transition-all ">
              Retrouvez tous nos produits comparés
              <ArrowRight className="ml-2 inline-block size-4 text-primary" />
            </Link>
          </div>
        </motion.div>
        <ImageFrame
          src="/images/3.png"
          alt="Services personnalisés Safe Courtage"
          icon={ShieldCheck}
          flip
          className="h-80 lg:h-full lg:max-h-100"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <ImageFrame
          src="/images/2.jpg"
          alt="Équipe de courtiers mutuelle"
          icon={Users}
          className="h-80 lg:h-full lg:max-h-100 order-2 lg:order-1"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center order-1 lg:order-2"
        >
          <h2 className="text-3xl font-semibold">
            Transformez Votre Assurance en <span className="text-primary">Atout Financier</span> avec Safe Courtage
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Notre équipe dévouée de{" "}
            <strong className="font-semibold text-foreground">courtiers mutuelle</strong> et
            d'<strong className="font-semibold text-foreground">experts en assurance</strong> est
            prête à mettre en œuvre son savoir-faire pour vous offrir les{" "}
            <span className="font-semibold text-primary">meilleurs produits et services</span> sur
            le marché.
          </p>
          <div className="space-y-3 text-sm text-muted-foreground sm:text-base leading-relaxed">
            <p className="font-semibold text-foreground">Que vous cherchiez à :</p>
            <ul className="space-y-2">
              <CheckItem>
                optimiser votre{" "}
                <strong className="font-semibold text-foreground">couverture d'assurance santé</strong>
              </CheckItem>
              <CheckItem>
                <strong className="font-semibold text-foreground">protéger votre domicile</strong>
              </CheckItem>
              <CheckItem>
                <strong className="font-semibold text-foreground">assurer vos biens</strong>
              </CheckItem>
            </ul>
            <p>Nous avons les solutions pour répondre à vos besoins.</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 relative items-center">
        <ImageFrame
          src="/images/5.jpg"
          alt="Tranquillité d'esprit et protection complète"
          icon={HeartHandshake}
          className="h-80 lg:h-full lg:max-h-100 order-2 lg:order-1"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl space-y-4 lg:col-span-3 h-full flex flex-col justify-center order-1 lg:order-2"
        >
          <h2 className="text-3xl font-semibold">
            <span className="text-primary">Tranquillité d'Esprit</span> avec des Tarifs Compétitifs et une Protection Complète
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Chez <strong className="font-semibold text-foreground">Safe Courtage</strong>, nous
            croyons en la valeur de la{" "}
            <span className="font-semibold text-primary">tranquillité d'esprit</span>. En
            travaillant avec nous, vous bénéficierez de :
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground sm:text-base leading-relaxed">
            <CheckItem>
              <strong className="font-semibold text-foreground">Tarifs compétitifs</strong>
            </CheckItem>
            <CheckItem>
              <strong className="font-semibold text-foreground">Couverture complète</strong>
            </CheckItem>
            <CheckItem>
              <strong className="font-semibold text-foreground">Service client exceptionnel</strong>
            </CheckItem>
            <CheckItem>
              La certitude d'être <strong className="font-semibold text-foreground">correctement protégé</strong>
            </CheckItem>
          </ul>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Nous sommes fiers de notre capacité à{" "}
            <span className="font-semibold text-primary">négocier les meilleurs accords</span> pour
            nos clients.
          </p>
        </motion.div>
      </div>
    </section>
  )
}