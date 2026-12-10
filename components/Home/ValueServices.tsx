"use client"

import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight, HeartPulse, Landmark, ShieldCheck, type LucideIcon } from "lucide-react"

type Service = {
  title: string
  description: string
  href: string
  image: string
  icon: LucideIcon
}

const VALUE_SERVICES: Service[] = [
  {
    title: "Complémentaire santé",
    description: "Protégez-vous contre les circonstances imprévues liées à la santé.",
    href: "https://safecourtage.fr/devis",
    image: "/images/6.jpg",
    icon: HeartPulse,
  },
  {
    title: "Prévoyance TNS",
    description: "Protégez votre situation financière et protégez votre famille.",
    href: "https://safecourtage.fr/devis",
    image: "/images/7.jpg",
    icon: ShieldCheck,
  },
  {
    title: "Assurance emprunteur",
    description: "Protégez-vous et vos proches, contre les accidents.",
    href: "https://safecourtage.fr/devis",
    image: "/images/8.jpg",
    icon: Landmark,
  },
]

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { title, description, href, image, icon: Icon } = service
  const reversed = index % 2 === 1

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-primary/20 bg-background sm:grid-cols-2 sm:rounded-4xl"
    >
      <div
        className={`relative h-52 overflow-hidden sm:h-full sm:min-h-60 ${
          reversed ? "sm:order-2" : ""
        }`}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent" />
      </div>

      <div className="relative flex flex-col justify-center gap-3 p-8">
        <span className="text-5xl font-bold leading-none text-primary/15">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-lg font-semibold text-foreground sm:text-xl">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        <Link
          href={href}
          className="mt-2 flex items-center gap-2 border-t border-primary/20 pt-4 text-sm font-medium text-primary transition-all hover:gap-3"
        >
          Retrouvez tous nos produits comparés
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>
    </motion.div>
  )
}

export function ValueServices() {
  return (
    <div className="my-10 bg-primary/5">
      <section className="relative mx-auto max-w-6xl space-y-12 overflow-hidden px-4 py-16 sm:space-y-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center"
        >
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            Notre valeur ajoutée ? Des garanties adaptées au{" "}
            <span className="text-primary">meilleur tarif</span> !
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto grid max-w-3xl grid-cols-1 gap-6"
        >
          {VALUE_SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </motion.div>
      </section>
    </div>
  )
}