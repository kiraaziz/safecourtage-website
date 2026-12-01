"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"

const PARTNERS = [
  { src: "https://safecourtage.fr/wp-content/uploads/2023/01/april-1-e1672739297517.png", alt: "logo april", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-fma-assurances@2x.png", alt: "fma-assurances", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/neoliane-png.png", alt: "neoliane-png", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/logo-netvox-e1695998189482-removebg-preview.png", alt: "netvox", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/01/swisslife-e1672832341144.png", alt: "swisslife", href: "https://www.swisslife.fr/" },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo_Alptis-e1695997946343.png", alt: "Logo_Alptis", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/assurema.png", alt: "assurema", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/png.png", alt: "zephir assurances logo", href: null },
  { src: "https://safecourtage.fr/wp-content/uploads/2023/09/Logo-officiel-SOLLY-AZAR_0.png", alt: "officiel-SOLLY-AZAR", href: null },
]

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
}

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const visualVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/20 via-primary/10 to-transparent">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-24 lg:py-48">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <motion.div
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
              className="relative z-10 flex flex-col items-start lg:col-span-7"
            >
              <motion.p
                variants={heroItemVariants}
                className="font-medium bg-primary/10 py-1 px-4 w-max rounded-full text-primary mb-4 text-xs sm:text-sm"
              >
                Cabinet de Courtage Polyvalent
              </motion.p>
              <motion.h1
                variants={heroItemVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-2xl text-navy leading-tight"
              >
                Safe Courtage vous offre une gamme complète de services en assurance.
              </motion.h1>
              <motion.p
                variants={heroItemVariants}
                className="text-foreground/60 max-w-2xl mt-4 text-sm sm:text-base leading-relaxed"
              >
                Notre expertise s'étend bien au-delà de la simple médiation en courtier mutuelle. Nous sommes votre guichet unique pour tous vos besoins d'assurance, que ce soit pour la santé, la vie, l'automobile, l'habitation ou plus encore.
              </motion.p>
              <motion.div
                variants={heroItemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-start mt-6 sm:mt-8 -space-x-2"
              >
                <Link
                  href="/devis"
                  className="bg-cta hover:bg-cta-hover transition-colors text-base sm:text-xl font-medium px-6 sm:px-8 h-12 sm:h-14 rounded-full text-cta-foreground pr-10 sm:pr-12 flex items-center justify-center transition-opacity group-hover:opacity-95"
                >
                  Demander Devis
                </Link>
                <Link
                  href="/devis"
                  aria-label="Demander un devis"
                  className="bg-cta hover:bg-cta-hover transition-colors flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full text-cta-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-5 h-5 sm:w-7 sm:h-7" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={visualVariants}
              initial="hidden"
              animate="visible"
              className="relative flex items-center justify-center lg:col-span-5"
            >
              <motion.div
                animate={{ rotate: [90, 96, 90], scale: [1.5, 1.56, 1.5] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 right-2 sm:right-6 -z-10 pointer-events-none"
              >
                <svg className="fill-primary/35 w-36 h-36 sm:w-52 sm:h-52" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
                  <path d="M 64 128 C 64 163.346 92.654 192 128 192 L 128 256 C 57.308 256 0 198.692 0 128 Z M 192 128 C 192 163.346 220.654 192 256 192 L 256 256 C 185.308 256 128 198.692 128 128 Z M 64 0 C 64 35.346 92.654 64 128 64 L 128 128 C 57.308 128 0 70.692 0 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
                </svg>
              </motion.div>

              <motion.div
                animate={{ rotate: [90, 84, 90], y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 left-2 sm:left-4 -z-10 pointer-events-none"
              >
                <svg className="fill-primary/20 w-28 h-28 sm:w-40 sm:h-40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="none">
                  <path d="M 64 128 C 64 163.346 92.654 192 128 192 L 128 256 C 57.308 256 0 198.692 0 128 Z M 192 128 C 192 163.346 220.654 192 256 192 L 256 256 C 185.308 256 128 198.692 128 128 Z M 64 0 C 64 35.346 92.654 64 128 64 L 128 128 C 57.308 128 0 70.692 0 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
                </svg>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96 bg-primary/50 backdrop-blur-3xl rounded-full flex items-end justify-center overflow-hidden shadow-lg"
              >
                <img
                  src="/images/1.png"
                  alt="Safe Courtage conseiller assurance"
                  className="w-full h-full object-cover object-top translate-y-4 sm:translate-y-6 scale-105"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden py-10 sm:py-12 mt-4 sm:mt-8"
      >
        <div className="relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center"
          >
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <div key={i} className="px-6 sm:px-10 shrink-0">
                {partner.href ? (
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <img
                      src={partner.src}
                      alt={partner.alt}
                      className="h-9 sm:h-12 w-auto object-contain"
                    />
                  </a>
                ) : (
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    className="h-9 sm:h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                  />
                )}
              </div>
            ))}
          </motion.div>
        </div>

        <h2 className="mx-auto mt-6 px-4 text-center text-foreground/60 text-xs sm:text-sm max-w-xl">
          Trouver l'assurance qui vous convient et assure votre remboursement risque
        </h2>
      </motion.section>
    </div>
  )
}