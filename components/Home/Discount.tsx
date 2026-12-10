"use client"

import { motion, type Variants } from "framer-motion"

type Discount = {
  percent: number
  title: string
  description: string
  icon: string
}

const FEATURED: Discount = {
  percent: 60,
  title: "Assurance emprunteur",
  description: "Bénéficiez jusqu'à 60% de réduction sur votre assurance de prêt.",
  icon: "/icons/3.png",
}

const DISCOUNTS: Discount[] = [
  {
    percent: 30,
    title: "Mutuelle santé",
    description: "Bénéficiez jusqu'à 30% de réduction",
    icon: "/icons/1.png",
  },
  {
    percent: 35,
    title: "Assurance habitation",
    description: "Bénéficiez jusqu'à 35% de réduction",
    icon: "/icons/2.png",
  },
  {
    percent: 25,
    title: "Prévoyance et Auto",
    description: "Bénéficiez jusqu'à 25% de réduction",
    icon: "/icons/4.png",
  },
]

const SVG_PATH =
  "M 160 0 C 177.397 0 191.551 13.883 191.989 31.174 L 192.011 32.826 C 192.442 49.843 206.157 63.558 223.174 63.989 L 224.826 64.011 C 242.117 64.449 256 78.603 256 96 C 256 113.673 241.673 128 224 128 C 241.673 128 256 142.327 256 160 C 256 177.397 242.117 191.551 224.826 191.989 L 223.174 192.011 C 206.157 192.442 192.442 206.157 192.011 223.174 L 191.989 224.826 C 191.551 242.117 177.397 256 160 256 C 142.327 256 128 241.673 128 224 C 128 241.673 113.673 256 96 256 C 78.603 256 64.449 242.117 64.01 224.826 L 63.99 223.174 C 63.558 206.157 49.843 192.442 32.826 192.011 L 31.174 191.989 C 13.883 191.551 0 177.397 0 160 C 0 142.327 14.327 128 32 128 C 14.327 128 0 113.673 0 96 C 0 78.603 13.883 64.449 31.174 64.01 L 32.826 63.99 C 49.843 63.558 63.558 49.843 63.989 32.826 L 64.011 31.174 C 64.449 13.883 78.603 0 96 0 C 113.673 0 128 14.327 128 32 C 128 14.327 142.327 0 160 0 Z M 128 64 C 128 99.346 99.346 128 64 128 C 99.346 128 128 156.654 128 192 C 128 156.654 156.654 128 192 128 C 156.654 128 128 99.346 128 64 Z"

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
}

function FeaturedCard({ item }: { item: Discount }) {
  const { percent, title, description, icon } = item

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground sm:rounded-4xl sm:p-10 lg:col-span-2"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="256"
        height="256"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-16 scale-125 fill-primary-foreground/10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-150"
      >
        <path d={SVG_PATH} />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="rounded-full border border-primary-foreground/30 px-3 py-1 text-xs font-medium uppercase tracking-wider">
          Remise maximale
        </span>
      </div>

      <div className="relative z-10 mt-10 space-y-3">
        <p className="text-sm font-medium opacity-80">Jusqu'à</p>
        <p className="text-7xl font-bold leading-none sm:text-8xl">{percent}%</p>
        <h3 className="pt-2 text-xl font-semibold sm:text-2xl">{title}</h3>
        <p className="text-sm leading-relaxed opacity-80">{description}</p>
      </div>
    </motion.div>
  )
}

function DiscountRow({ item }: { item: Discount }) {
  const { percent, title, description, icon } = item

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="flex items-center gap-4 rounded-3xl border border-border/50 bg-muted/50 p-5 sm:gap-6 sm:rounded-4xl sm:p-7"
    >
      <div className="min-w-0 flex-1 space-y-2">
        <h3 className="text-base font-semibold text-foreground sm:text-lg">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{description}</p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-primary/10">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${percent}%` }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="h-full rounded-full bg-primary"
          />
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-xs text-muted-foreground">jusqu'à</p>
        <p className="text-3xl font-bold leading-none text-primary sm:text-4xl">{percent}%</p>
      </div>
    </motion.div>
  )
}

export function Discount() {
  return (
    <section className="relative mx-auto max-w-6xl space-y-12 overflow-hidden px-4 py-16 sm:space-y-16 sm:px-6 sm:py-24 lg:px-8">
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center"
      >
        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl md:text-4xl">
          Les plafonds des <span className="text-primary">remises</span>
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Vous profitez de{" "}
          <strong className="font-semibold text-foreground">remises sur les cotisations</strong> de
          vos différentes assurances : mutuelle santé, prévoyance, auto, habitation, emprunteur…
        </p>
      </motion.div>

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-5"
      >
        <FeaturedCard item={FEATURED} />

        <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-3 lg:justify-between">
          {DISCOUNTS.map((item) => (
            <DiscountRow key={item.title} item={item} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}