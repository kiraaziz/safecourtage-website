"use client"
import Link from "next/link"
import { motion, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"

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

const PRODUCTS: any = [
  { label: "Mutuelle santé", detail: "jusqu’à −30 %", href: "/mutuelle-sante", icon: "/icons/1.png", tint: "bg-lavender" },
  { label: "Habitation", detail: "jusqu’à −35 %", href: "/assurance-habitation", icon: "/icons/2.png", tint: "bg-sun-soft" },
  { label: "Emprunteur", detail: "jusqu’à −60 %", href: "/assurance-emprunteur", icon: "/icons/3.png", tint: "bg-navy-soft" },
  { label: "Auto & 2-roues", detail: "jusqu’à −25 %", href: "/assurance_auto", icon: "/icons/4.png", tint: "bg-mint" },
  { label: "Prévoyance", detail: "famille et revenus", href: "/assurance-prevoyance", icon: "/icons/5.png", tint: "bg-blush" },
  { label: "Autre besoin", detail: "obsèques, animaux...", href: "/devis", icon: "/icons/6.png", tint: "bg-white" },
]


export function Hero() {
  return (
    <div className="-mt-20">
      <section className="relative overflow-hidden ">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
            <motion.div
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
              className="relative z-10 flex flex-col items-start"
            >
              <motion.h1
                variants={heroItemVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight max-w-2xl leading-tight"
              >
                <span className=" text-primary mr-2">
                  Safe Courtage,
                </span>
                gamme complète de services en assurance.
              </motion.h1>
              <Link href={"devis"} className="mt-2 text-foreground/60 hover:text-foreground flex items-center justify-start gap-1 hover:gap-2.5 transition-all ">
                Retrouvez tous nos produits comparés
                <ArrowRight className="ml-2 inline-block size-4 text-primary" />
              </Link>
            </motion.div>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PRODUCTS.map(({ label, detail, href, icon }: any) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "group bg-muted/50 border-border/50 relative flex h-44 flex-col justify-between rounded-[28px] border-[1.5px] p-5 duration-200 hover:-translate-y-1 motion-reduce:transform-none sm:h-46",
                    )}
                  >
                    <span className={cn("leaf flex size-14 items-center justify-center mt-auto mb-5")}>
                      <img src={icon} className="h-10 w-10 object-contain" />
                    </span>
                    <span>
                      <span className="block font-display text-lg text-foreground leading-tight font-medium tracking-tight sm:text-xl">{label}</span>
                      <span className={cn("text-sm text-slate-text")}>{detail}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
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
        {/* 
        <h2 className="mx-auto mt-6 px-4 text-center text-foreground/60 text-xs sm:text-sm max-w-xl">
          Trouver l'assurance qui vous convient et assure votre remboursement risque
        </h2> */}
      </motion.section>
    </div>
  )
}