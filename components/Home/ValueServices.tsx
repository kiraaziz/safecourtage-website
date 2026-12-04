"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"

const VALUE_SERVICES = [
  {
    title: "Complémentaire santé",
    description:
      "Protégez-vous contre les circonstances imprévues liées à la santé.",
    href: "/devis?type=sante",
    cardStyle: "bg-primary/20",
    svgPath:
      "M 164 0 C 188.301 0 208 19.7 208 44 C 208 45.417 207.93 46.818 207.799 48.2 C 209.182 48.07 210.583 48 212 48 C 236.301 48 256 67.7 256 92 C 256 106.883 248.609 120.037 237.3 128 C 248.609 135.963 256 149.117 256 164 C 256 188.301 236.301 208 212 208 C 210.583 208 209.182 207.93 207.799 207.799 C 207.93 209.182 208 210.583 208 212 C 208 236.301 188.301 256 164 256 C 149.117 256 135.963 248.609 128 237.3 C 120.037 248.609 106.883 256 92 256 C 67.7 256 48 236.301 48 212 C 48 210.583 48.07 209.182 48.2 207.799 C 46.804 207.932 45.402 207.999 44 208 C 19.7 208 0 188.301 0 164 C 0 149.118 7.39 135.963 18.7 128 C 7.39 120.037 0 106.882 0 92 C 0 67.7 19.7 48 44 48 C 45.417 48 46.818 48.07 48.2 48.2 C 48.07 46.818 48 45.417 48 44 C 48 19.7 67.7 0 92 0 C 106.882 0 120.037 7.39 128 18.7 C 135.963 7.39 149.118 0 164 0 Z M 128 69.3 C 120.037 80.61 106.883 88 92 88 C 90.583 88 89.182 87.93 87.799 87.799 C 87.932 89.195 87.999 90.597 88 92 C 88 106.883 80.61 120.037 69.3 128 C 80.61 135.963 88 149.117 88 164 C 88 165.417 87.93 166.818 87.799 168.2 C 89.182 168.069 90.583 168 92 168 C 106.882 168 120.037 175.39 128 186.699 C 135.963 175.39 149.118 168 164 168 C 165.417 168 166.818 168.069 168.2 168.2 C 168.067 166.804 168 165.402 168 164 C 168 149.118 175.39 135.963 186.699 128 C 175.39 120.037 168 106.882 168 92 C 168 90.583 168.069 89.182 168.2 87.799 C 166.804 87.932 165.402 87.999 164 88 C 149.117 88 135.963 80.61 128 69.3 Z",
  },
  {
    title: "Prévoyance TNS",
    description:
      "Protégez votre situation financière et protégez votre famille.",
    href: "https://safecourtage.fr/devis",
    cardStyle: "bg-foreground/5",
    svgPath:
      "M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z",
  },
  {
    title: "Assurance emprunteur",
    description:
      "Protégez-vous et vos proches, contre les accidents.",
    href: "https://safecourtage.fr/devis",
    cardStyle: "bg-muted/20 border border-primary/20",
    svgPath:
      "M 160 0 C 177.397 0 191.551 13.883 191.989 31.174 L 192.011 32.826 C 192.442 49.843 206.157 63.558 223.174 63.989 L 224.826 64.011 C 242.117 64.449 256 78.603 256 96 C 256 113.673 241.673 128 224 128 C 241.673 128 256 142.327 256 160 C 256 177.397 242.117 191.551 224.826 191.989 L 223.174 192.011 C 206.157 192.442 192.442 206.157 192.011 223.174 L 191.989 224.826 C 191.551 242.117 177.397 256 160 256 C 142.327 256 128 241.673 128 224 C 128 241.673 113.673 256 96 256 C 78.603 256 64.449 242.117 64.01 224.826 L 63.99 223.174 C 63.558 206.157 49.843 192.442 32.826 192.011 L 31.174 191.989 C 13.883 191.551 0 177.397 0 160 C 0 142.327 14.327 128 32 128 C 14.327 128 0 113.673 0 96 C 0 78.603 13.883 64.449 31.174 64.01 L 32.826 63.99 C 49.843 63.558 63.558 49.843 63.989 32.826 L 64.011 31.174 C 64.449 13.883 78.603 0 96 0 C 113.673 0 128 14.327 128 32 C 128 14.327 142.327 0 160 0 Z M 128 64 C 128 99.346 99.346 128 64 128 C 99.346 128 128 156.654 128 192 C 128 156.654 156.654 128 192 128 C 156.654 128 128 99.346 128 64 Z",
  },
]

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export function ValueServices() {
  return (
    <section className="relative overflow-hidden mx-auto max-w-6xl space-y-12 sm:space-y-16 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-3xl space-y-4 text-center flex flex-col items-center"
      >
        <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
          Nos Garanties
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-navy/70">
          Notre valeur ajoutée ? Des garanties adaptées au meilleur tarif !
        </h2>
      </motion.div>

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3"
      >
        {VALUE_SERVICES.map((service) => (
          <motion.div
            key={service.title}
            variants={cardVariants}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className={`group relative flex flex-col overflow-hidden rounded-3xl sm:rounded-4xl px-6 py-8 sm:px-8 sm:py-10 ${service.cardStyle}`}
          >
            <div className="relative z-10 space-y-3 mb-10 sm:mb-12">
              <h3 className="text-lg sm:text-xl font-medium text-foreground">
                {service.title}
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                {service.description}
              </p>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative z-10 mt-auto flex items-center -space-x-2 w-full"
            >
              <Link
                href={service.href}
                className="bg-cta hover:bg-cta-hover transition-colors text-sm sm:text-base font-medium px-5 sm:px-6 h-12 rounded-full text-cta-foreground flex items-center justify-center pr-8 sm:pr-10 w-full transition-opacity group-hover:opacity-95"
              >
                Demander Devis
              </Link>
              <Link
                href={service.href}
                aria-label={`Demander un devis pour ${service.title}`}
                className="bg-cta hover:bg-cta-hover transition-colors flex items-center justify-center w-12 h-12 rounded-full text-cta-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight size={20} />
              </Link>
            </motion.div>

            <motion.svg
              whileHover={{ rotate: 8, scale: 1.15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fill-primary/20 absolute -right-12 -bottom-24 scale-100 sm:scale-125 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              width="256"
              height="256"
              fill="none"
            >
              <path d={service.svgPath} />
            </motion.svg>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}