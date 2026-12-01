"use client"

import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"
import { motion, type Variants } from "framer-motion"

const TESTIMONIALS = [
  {
    stars: 5,
    quote:
      "Je suis entièrement satisfait des services d'assurance proposés par la meilleure plateforme d'assurance.",
    avatar: "https://safecourtage.fr/wp-content/uploads/2023/07/11.png",
    author: "Voleta Labrecque",
    role: "Retraitée",
    cardStyle: "bg-primary/20",
    svgPath:
      "M 164 0 C 188.301 0 208 19.7 208 44 C 208 45.417 207.93 46.818 207.799 48.2 C 209.182 48.07 210.583 48 212 48 C 236.301 48 256 67.7 256 92 C 256 106.883 248.609 120.037 237.3 128 C 248.609 135.963 256 149.117 256 164 C 256 188.301 236.301 208 212 208 C 210.583 208 209.182 207.93 207.799 207.799 C 207.93 209.182 208 210.583 208 212 C 208 236.301 188.301 256 164 256 C 149.117 256 135.963 248.609 128 237.3 C 120.037 248.609 106.883 256 92 256 C 67.7 256 48 236.301 48 212 C 48 210.583 48.07 209.182 48.2 207.799 C 46.804 207.932 45.402 207.999 44 208 C 19.7 208 0 188.301 0 164 C 0 149.118 7.39 135.963 18.7 128 C 7.39 120.037 0 106.882 0 92 C 0 67.7 19.7 48 44 48 C 45.417 48 46.818 48.07 48.2 48.2 C 48.07 46.818 48 45.417 48 44 C 48 19.7 67.7 0 92 0 C 106.882 0 120.037 7.39 128 18.7 C 135.963 7.39 149.118 0 164 0 Z M 128 69.3 C 120.037 80.61 106.883 88 92 88 C 90.583 88 89.182 87.93 87.799 87.799 C 87.932 89.195 87.999 90.597 88 92 C 88 106.883 80.61 120.037 69.3 128 C 80.61 135.963 88 149.117 88 164 C 88 165.417 87.93 166.818 87.799 168.2 C 89.182 168.069 90.583 168 92 168 C 106.882 168 120.037 175.39 128 186.699 C 135.963 175.39 149.118 168 164 168 C 165.417 168 166.818 168.069 168.2 168.2 C 168.067 166.804 168 165.402 168 164 C 168 149.118 175.39 135.963 186.699 128 C 175.39 120.037 168 106.882 168 92 C 168 90.583 168.069 89.182 168.2 87.799 C 166.804 87.932 165.402 87.999 164 88 C 149.117 88 135.963 80.61 128 69.3 Z",
  },
  {
    stars: 5,
    quote:
      "J'ai enfin trouvé la meilleure plateforme d'assurance qui offre les meilleurs services",
    avatar: "https://safecourtage.fr/wp-content/uploads/2023/07/22.png",
    author: "Nanna Lereau",
    role: "Chirurgienne",
    cardStyle: "bg-foreground/5",
    svgPath:
      "M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z",
  },
  {
    stars: 5,
    quote:
      "Cette plateforme d'assurance offre un service de grande qualité et je me sens pleinement satisfait.",
    avatar: "https://safecourtage.fr/wp-content/uploads/2023/07/363.png",
    author: "Claude Labelle",
    role: "Ingénieur R&D retraité",
    cardStyle: "bg-muted/20 border border-primary/20",
    svgPath:
      "M 160 0 C 177.397 0 191.551 13.883 191.989 31.174 L 192.011 32.826 C 192.442 49.843 206.157 63.558 223.174 63.989 L 224.826 64.011 C 242.117 64.449 256 78.603 256 96 C 256 113.673 241.673 128 224 128 C 241.673 128 256 142.327 256 160 C 256 177.397 242.117 191.551 224.826 191.989 L 223.174 192.011 C 206.157 192.442 192.442 206.157 192.011 223.174 L 191.989 224.826 C 191.551 242.117 177.397 256 160 256 C 142.327 256 128 241.673 128 224 C 128 241.673 113.673 256 96 256 C 78.603 256 64.449 242.117 64.01 224.826 L 63.99 223.174 C 63.558 206.157 49.843 192.442 32.826 192.011 L 31.174 191.989 C 13.883 191.551 0 177.397 0 160 C 0 142.327 14.327 128 32 128 C 14.327 128 0 113.673 0 96 C 0 78.603 13.883 64.449 31.174 64.01 L 32.826 63.99 C 49.843 63.558 63.558 49.843 63.989 32.826 L 64.011 31.174 C 64.449 13.883 78.603 0 96 0 C 113.673 0 128 14.327 128 32 C 128 14.327 142.327 0 160 0 Z M 128 64 C 128 99.346 99.346 128 64 128 C 99.346 128 128 156.654 128 192 C 128 156.654 156.654 128 192 128 C 156.654 128 128 99.346 128 64 Z",
  },
  {
    stars: 4,
    quote:
      "Je suis reconnaissante pour l'offre d'assurance que vous m'avez présentée via cette plateforme d'assurance.",
    avatar: "https://safecourtage.fr/wp-content/uploads/2023/07/454.png",
    author: "Fantina Ouellet",
    role: "Hôtesse de l'air",
    cardStyle: "bg-primary/20",
    svgPath:
      "M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z",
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

export function Testimonials() {
  return (
    <section className="relative overflow-hidden mx-auto max-w-6xl space-y-14 sm:space-y-20 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-3xl space-y-4 text-center flex flex-col items-center"
      >
        <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
          Avis Clients
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-navy">
          Témoignage
        </h2>
        <p className="text-sm sm:text-base text-foreground/60 max-w-2xl">
          Safe-courtage.com offre une plateforme complète pour comparer, souscrire et gérer vos contrats d'assurances !
        </p>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start lg:col-span-4 lg:sticky lg:top-24"
        >
          <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
            Retours Vérifiés
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium">
            À propos de nos clients
          </h2>
          <p className="text-sm text-foreground/60 max-w-md lg:max-w-none">
            Nous sommes encouragés par vos commentaires et nous nous efforçons de fournir les meilleurs services. Merci beaucoup !
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:col-span-8"
        >
          {TESTIMONIALS.map((item) => (
            <motion.div
              key={item.author}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-4xl px-6 py-8 sm:px-8 sm:py-10 ${item.cardStyle}`}
            >
              <div className="relative space-y-4 z-10">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${idx < item.stars ? "fill-primary" : "opacity-30"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {item.quote}
                </p>
              </div>

              <div className="relative mt-8 flex items-center gap-3 z-10">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/30 shrink-0"
                />
                <div className="text-sm">
                  <div className="font-medium text-foreground">{item.author}</div>
                  <div className="text-xs text-foreground/60">{item.role.trim()}</div>
                </div>
              </div>

              <svg
                className="fill-primary/20 absolute -right-12 -bottom-24 scale-100 sm:scale-110 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                width="256"
                height="256"
                fill="none"
              >
                <path d={item.svgPath} />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative overflow-hidden rounded-3xl sm:rounded-4xl bg-primary/20 px-6 py-10 sm:px-12 sm:py-12"
      >
        <svg
          className="fill-primary/20 absolute -right-10 -bottom-24 scale-100 sm:scale-125 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          width="256"
          height="256"
          fill="none"
        >
          <path d="M 191.173 128.005 C 156.208 128.448 128 156.93 128 192 C 128 227.346 156.654 256 192 256 L 256 256 L 256 216 L 192 216 C 178.745 216 168 205.255 168 192 C 168 178.745 178.745 168 192 168 L 256 168 L 256 88 L 192 88 C 178.745 88 168 77.255 168 64 C 168 50.745 178.745 40 192 40 L 256 40 L 256 0 L 192 0 C 156.654 0 128 28.654 128 64 C 128 99.346 156.654 128 192 128 Z M 0 40 L 64 40 C 77.255 40 88 50.745 88 64 C 88 77.255 77.255 88 64 88 L 0 88 L 0 168 L 64 168 C 77.255 168 88 178.745 88 192 C 88 205.255 77.255 216 64 216 L 0 216 L 0 256 L 64 256 C 99.346 256 128 227.346 128 192 C 128 156.93 99.792 128.448 64.827 128.005 L 64 128 C 99.346 128 128 99.346 128 64 C 128 28.654 99.346 0 64 0 L 0 0 Z" />
        </svg>

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
              Devis Rapide
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground">
              Prêt à commencer?
            </h2>
            <p className="text-sm text-foreground/70">
              Commencez par gérer vos contrats plus efficacement !
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative flex items-center -space-x-2 w-full sm:w-auto"
          >
            <Link
              href="/devis"
              className="bg-cta hover:bg-cta-hover transition-colors text-sm sm:text-base font-medium px-5 sm:px-6 min-h-12 py-2.5 rounded-full text-cta-foreground flex items-center justify-center text-center pr-8 sm:pr-10 w-full sm:w-auto"
            >
              Obtenez votre devis gratuit en moins de 2 minutes !
            </Link>
            <Link
              href="/devis"
              aria-label="Obtenir un devis"
              className="bg-cta hover:bg-cta-hover transition-colors flex items-center justify-center w-12 h-12 rounded-full text-cta-foreground shrink-0"
            >
              <ArrowUpRight size={22} />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}