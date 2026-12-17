"use client"

import { motion, type Variants } from "framer-motion"
import { ArrowUpRight, ChevronDown, Star } from "lucide-react"
import Link from "next/link"
import type { pages } from "@/lib/data/pages"
import { shared } from "@/lib/data/shared"

const CARD_STYLES = ["bg-primary/20", "bg-foreground/5", "bg-muted/20 border border-primary/20"]

const SHAPES = [
  "M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z",
  "M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z",
  "M 191.173 128.005 C 156.208 128.448 128 156.93 128 192 C 128 227.346 156.654 256 192 256 L 256 256 L 256 216 L 192 216 C 178.745 216 168 205.255 168 192 C 168 178.745 178.745 168 192 168 L 256 168 L 256 88 L 192 88 C 178.745 88 168 77.255 168 64 C 168 50.745 178.745 40 192 40 L 256 40 L 256 0 L 192 0 C 156.654 0 128 28.654 128 64 C 128 99.346 156.654 128 192 128 Z M 0 40 L 64 40 C 77.255 40 88 50.745 88 64 C 88 77.255 77.255 88 64 88 L 0 88 L 0 168 L 64 168 C 77.255 168 88 178.745 88 192 C 88 205.255 77.255 216 64 216 L 0 216 L 0 256 L 64 256 C 99.346 256 128 227.346 128 192 C 128 156.93 99.792 128.448 64.827 128.005 L 64 128 C 99.346 128 128 99.346 128 64 C 128 28.654 99.346 0 64 0 L 0 0 Z",
]

const heroVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export type LegacyPageData = (typeof pages)[number]

/** Article page imported from the former WordPress site, with its animated hero and sections. */
export function LegacyPage({ page }: { page: LegacyPageData }) {

  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden bg-linear-to-b from-primary/20 via-primary/10 to-transparent">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-24 lg:py-48">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <motion.div
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              className="relative z-10 flex flex-col items-start lg:col-span-7"
            >
              <motion.h1
                variants={itemVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-2xl text-navy leading-tight"
              >
                {page.title}
              </motion.h1>
              <motion.div variants={itemVariants} className="mt-6 flex flex-col items-start gap-3">
                {page.points.map((point) => (
                  <p key={point} className="font-medium bg-primary/10 py-1 px-4 rounded-full text-primary text-xs sm:text-sm">
                    {point}
                  </p>
                ))}
              </motion.div>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-start mt-6 sm:mt-8 -space-x-2"
              >
                <Link
                  href={page.href}
                  className="bg-cta hover:bg-cta-hover transition-colors text-base sm:text-xl font-medium px-6 sm:px-8 h-12 sm:h-14 rounded-full text-cta-foreground pr-10 sm:pr-12 flex items-center justify-center transition-opacity group-hover:opacity-95"
                >
                  Obtenir un devis
                </Link>
                <Link
                  href={page.href}
                  aria-label="Obtenir un devis"
                  className="bg-cta hover:bg-cta-hover transition-colors flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full text-cta-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-5 h-5 sm:w-7 sm:h-7" />
                </Link>
              </motion.div>
            </motion.div>

            {page.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center lg:col-span-5"
              >
                <motion.img
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  src={page.image}
                  alt={page.title}
                  className="w-full max-w-md object-contain"
                />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden mx-auto max-w-6xl space-y-12 sm:space-y-16 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl space-y-4 text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
            Nos Valeurs
          </p>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3"
        >
          {shared.values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`group relative flex flex-col items-center text-center overflow-hidden rounded-3xl sm:rounded-4xl px-6 py-8 sm:px-8 sm:py-10 ${CARD_STYLES[index % 3]}`}
            >
              <img src={value.image} alt={value.title} className="relative z-10 h-16 w-16 object-contain" />
              <h3 className="relative z-10 mt-4 text-lg sm:text-xl font-medium text-foreground">{value.title}</h3>
              <p className="relative z-10 mt-2 text-sm text-foreground/70 leading-relaxed">{value.text}</p>
              <motion.svg
                whileHover={{ rotate: 8, scale: 1.15 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="fill-primary/20 absolute -right-12 -bottom-24 scale-100 sm:scale-110 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                width="256"
                height="256"
                fill="none"
              >
                <path d={SHAPES[index % 3]} />
              </motion.svg>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-24 lg:space-y-36">
        {page.sections.map((section, index) => (
          <div
            key={section.title}
            className={
              section.image
                ? "grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20 items-center"
                : "mx-auto max-w-3xl"
            }
          >
            {section.image && (
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className={`bg-primary/20 rounded-4xl lg:col-span-2 h-80 lg:h-full lg:max-h-130 overflow-hidden ${index % 2 === 0 ? "order-2" : "order-2 lg:order-1"}`}
              >
                <img src={section.image} alt={section.title} className="h-full w-full object-cover rounded-4xl" />
              </motion.div>
            )}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`space-y-4 flex flex-col justify-center ${section.image ? `lg:col-span-3 ${index % 2 === 0 ? "order-1" : "order-1 lg:order-2"}` : "text-center items-center"}`}
            >
              <h2 className="text-2xl sm:text-3xl font-medium">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm text-muted-foreground sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </motion.div>
          </div>
        ))}

        {page.banner && (
          <motion.img
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            src={page.banner}
            alt={page.title}
            className="w-full max-h-130 object-cover rounded-4xl"
          />
        )}
      </section>

      <motion.section
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative overflow-hidden mx-auto max-w-6xl rounded-3xl sm:rounded-4xl bg-primary/20 px-6 py-10 sm:px-12 sm:py-12"
      >
        <svg
          aria-hidden="true"
          className="fill-primary/20 absolute -right-10 -bottom-24 scale-100 sm:scale-125 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          width="256"
          height="256"
          fill="none"
        >
          <path d={SHAPES[2]} />
        </svg>
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
              Devis Rapide
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground">{page.cta}</h2>
            <p className="text-sm text-foreground/70">{shared.cta.text}</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative flex items-center -space-x-2 w-full sm:w-auto"
          >
            <Link
              href={page.href}
              className="bg-cta hover:bg-cta-hover transition-colors text-sm sm:text-base font-medium px-5 sm:px-6 min-h-12 py-2.5 rounded-full text-cta-foreground flex items-center justify-center text-center pr-8 sm:pr-10 w-full sm:w-auto"
            >
              {shared.cta.label}
            </Link>
            <Link
              href={page.href}
              aria-label="Obtenir un devis"
              className="bg-cta hover:bg-cta-hover transition-colors flex items-center justify-center w-12 h-12 rounded-full text-cta-foreground shrink-0"
            >
              <ArrowUpRight size={22} />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <section className="overflow-hidden py-10 sm:py-12 mt-8 sm:mt-16">
        <div className="relative flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center"
          >
            {[...shared.partners, ...shared.partners].map((partner, index) => (
              <div key={index} className="px-6 sm:px-10 shrink-0">
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="h-9 sm:h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden mx-auto max-w-6xl space-y-12 sm:space-y-16 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl space-y-4 text-center flex flex-col items-center"
        >
          <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
            Avis Clients
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-navy">Témoignage</h2>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2"
        >
          {shared.testimonials.map((item, index) => (
            <motion.div
              key={item.author}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-4xl px-6 py-8 sm:px-8 sm:py-10 ${CARD_STYLES[index % 3]}`}
            >
              <div className="relative space-y-4 z-10">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className={`h-4 w-4 ${star < item.stars ? "fill-primary" : "opacity-30"}`} />
                  ))}
                </div>
                <p className="text-sm text-foreground/75 leading-relaxed">{item.quote}</p>
              </div>
              <div className="relative mt-8 flex items-center gap-3 z-10">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/30 shrink-0"
                />
                <div className="text-sm font-medium text-foreground">{item.author}</div>
              </div>
              <svg
                aria-hidden="true"
                className="fill-primary/20 absolute -right-12 -bottom-24 scale-100 sm:scale-110 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                width="256"
                height="256"
                fill="none"
              >
                <path d={SHAPES[index % 3]} />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {page.faq.length > 0 && (
        <section className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-4 text-center flex flex-col items-center"
          >
            <p className="text-xs sm:text-sm font-medium text-primary bg-primary/10 w-max px-4 py-1 rounded-full">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-navy">Questions fréquentes</h2>
          </motion.div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="space-y-4"
          >
            {page.faq.map((item) => (
              <motion.details
                key={item.q}
                variants={cardVariants}
                className="group rounded-3xl bg-primary/10 px-6 py-5 sm:px-8"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base sm:text-lg font-medium text-foreground">
                  {item.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-4 space-y-3">
                  {item.a.map((paragraph) => (
                    <p key={paragraph} className="text-sm sm:text-base text-foreground/70 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.details>
            ))}
          </motion.div>
        </section>
      )}
    </div>
  )
}