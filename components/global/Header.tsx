"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, ChevronDown, ArrowUpRight, Phone } from "lucide-react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"

const PARTICULIER_GROUPS = [
  {
    title: "Assurances et Prévoyance",
    items: [
      { label: "Mutuelle Santé", href: "/mutuelle-sante" },
      { label: "Indemnités journalières Hospitalières", href: "/assurance-ijh" },
      { label: "Placement retraite (Epargne retraite)", href: "/plan-epargne-retraite-per" },
      { label: "Assurance Obsèque et Décès", href: "/assurance-obseques" },
      { label: "Garantie accident de la vie", href: "/assurance-accident-de-la-vie" },
      { label: "Assurance emprunteur", href: "/assurance-emprunteur" },
      { label: "Assurance prévoyance", href: "/assurance-prevoyance" },
      { label: "Protection juridique", href: "/assurance_juridique" },
      { label: "Assurance voyage", href: "/comment-opter-pour-une-assurance-assurance-voyage" },
    ],
  },
  {
    title: "Animaux",
    items: [
      { label: "Assurance animaux", href: "/assurance_animaux" },
    ],
  },
  {
    title: "Habitation",
    items: [
      { label: "Assurance habitation", href: "/assurance-habitation" },
    ],
  },
]

const AUTO_ITEMS = [
  { label: "Auto", href: "/assurance_auto" },
  { label: "Auto temporaire", href: "/assurance-temporaire-auto" },
  { label: "Camping-car", href: "/assurance-camping-car" },
  { label: "Caravane", href: "/assurance-caravane" },
  { label: "Moto", href: "/assurance-moto" },
  { label: "Scooter", href: "/assurance-scooter" },
  { label: "Vélo", href: "/assurance-velo-en-france" },
  { label: "Trottinette", href: "/assurance-trottinette-en-france" },
  { label: "Véhicule sans permis", href: "/assurance-vehicule-sans-permis" },
]

const PRO_GROUPS = [
  {
    title: "Auto pro",
    items: [
      { label: "Assurance véhicule pro", href: "/assurance-vehicule-pro" },
      { label: "Assurance VTC", href: "/assurance-vtc-france" },
      { label: "Assurance Taxi", href: "/assurance-taxi" },
    ],
  },
  {
    title: "Assurances collectives",
    items: [
      { label: "Mutuelle collective", href: "/mutuelle-collective" },
      { label: "Prévoyance collective", href: "/prevoyance-entreprise" },
    ],
  },
]

const MOBILE_LINKS = [
  { label: "Accueil", href: "https://safecourtage.fr" },
  { label: "Mutuelle santé", href: "/mutuelle-sante" },
  { label: "Assurance Auto", href: "/assurance_auto" },
  { label: "Assurance emprunteur", href: "/assurance-emprunteur" },
  { label: "Placement retraite", href: "/plan-epargne-retraite-per" },
]

const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.99,
    transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled
          ? "color-mix(in oklab, var(--background) 88%, transparent)"
          : "color-mix(in oklab, var(--background) 0%, transparent)",
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-[backdrop-filter,border-color,box-shadow] duration-300 ${
        scrolled
          ? "backdrop-blur-xl border-b"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <img
            src="https://safecourtage.fr/wp-content/uploads/2023/01/logo-2.png"
            alt="safe courtage logo"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <Link
            href="/"
            className="transition-colors hover:text-primary"
          >
            Accueil
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <Link
              href="/assurances"
              onFocus={() => setMegaMenuOpen(true)}
              className="inline-flex items-center gap-1.5 py-6 transition-colors hover:text-primary"
            >
              <span>Assurances</span>
              <motion.span
                animate={{ rotate: megaMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                <ChevronDown className="h-4 w-4 text-primary" />
              </motion.span>
            </Link>

            <AnimatePresence>
              {megaMenuOpen && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="fixed left-1/2 top-18 sm:top-20 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 overflow-hidden rounded-3xl sm:rounded-4xl border border-primary/20 bg-background/95 backdrop-blur-xl p-6 sm:p-8 shadow-2xl"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 256"
                    className="pointer-events-none absolute -right-24 -bottom-24 w-64 h-64 fill-primary/10"
                    fill="none"
                  >
                    <path d="M 128 128 C 128 198.692 70.692 256 0 256 C 0 185.308 57.308 128 128 128 Z M 128 128 C 198.692 128 256 185.308 256 256 C 185.308 256 128 198.692 128 128 Z M 0 0 C 70.692 0 128 57.308 128 128 C 57.308 128 0 70.692 0 0 Z M 256 0 C 256 70.692 198.692 128 128 128 C 128 57.308 185.308 0 256 0 Z" />
                  </svg>

                  <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="space-y-5 md:col-span-7">
                      <div className="flex justify-center">
                        <span className="text-xs font-medium tracking-wide text-primary bg-primary/10 px-4 py-1 rounded-full">
                          ASSURANCES PARTICULIERS
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-6 text-sm">
                        <div className="space-y-4">
                          {PARTICULIER_GROUPS.map((group) => (
                            <div key={group.title} className="space-y-2">
                              <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                                {group.title}
                              </p>
                              <ul className="divide-y divide-primary/10">
                                {group.items.map((item) => (
                                  <li key={item.label}>
                                    {item.href ? (
                                      <Link
                                        href={item.href}
                                        className="block py-1.5 text-foreground/75 transition-colors hover:text-primary"
                                      >
                                        {item.label}
                                      </Link>
                                    ) : (
                                      <span className="block py-1 text-xs text-foreground/40">
                                        {item.label}
                                      </span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                            Auto et Deux-Roues
                          </p>
                          <ul className="divide-y divide-primary/10">
                            {AUTO_ITEMS.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  className="block py-1.5 text-foreground/75 transition-colors hover:text-primary"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between space-y-6 rounded-3xl bg-primary/10 p-6 md:col-span-5">
                      <div className="space-y-5">
                        <div className="flex justify-center">
                          <span className="text-xs font-medium tracking-wide text-primary bg-primary/15 px-4 py-1 rounded-full">
                            ASSURANCES PRO
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          {PRO_GROUPS.map((group) => (
                            <div key={group.title} className="space-y-2">
                              <p className="text-xs font-semibold uppercase tracking-wider text-primary/80">
                                {group.title}
                              </p>
                              <ul className="divide-y divide-primary/15">
                                {group.items.map((item) => (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      className="block py-1.5 text-foreground/75 transition-colors hover:text-primary"
                                    >
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 rounded-2xl bg-background/85 p-5 text-center backdrop-blur-sm">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="group/cta flex items-center justify-center -space-x-2"
                        >
                          <Link
                            href="/comparateur-assurance-nos-produits-assurance#produitsAssurances"
                            className="bg-primary text-sm font-medium px-5 h-11 rounded-full text-primary-foreground flex items-center pr-8"
                          >
                            Voir plus de produits
                          </Link>
                          <Link
                            href="/comparateur-assurance-nos-produits-assurance#produitsAssurances"
                            aria-label="Voir plus de produits"
                            className="bg-primary flex items-center justify-center w-11 h-11 rounded-full text-primary-foreground shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                          >
                            <ArrowUpRight size={18} />
                          </Link>
                        </motion.div>

                        <p className="text-xs leading-relaxed text-foreground/70">
                          Nos conseillers en assurance sont là pour vous du lundi au vendredi, de 9h00 à 18h00 au{" "}
                          <a href="tel:0189711876" className="font-semibold text-primary hover:underline">
                            01 89 71 18 76
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/blog"
            className="transition-colors hover:text-primary"
          >
            Guides pratiques
          </Link>
          <Link
            href="/a-propos"
            className="transition-colors hover:text-primary"
          >
            À propos
          </Link>
          <Link
            href="/contact"
            className="transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden lg:block w-10" />

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact/"
            className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-95"
          >
            Contactez-nous
          </Link>

          <Sheet>
            <SheetTrigger>
              <motion.button
                type="button"
                aria-label="Open menu"
                whileTap={{ scale: 0.94 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary"
              >
                <Menu className="h-5 w-5" />
              </motion.button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between overflow-hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                className="pointer-events-none absolute -right-16 -bottom-16 w-60 h-60 fill-primary/15"
                fill="none"
              >
                <path d="M 164 0 C 188.301 0 208 19.7 208 44 C 208 45.417 207.93 46.818 207.799 48.2 C 209.182 48.07 210.583 48 212 48 C 236.301 48 256 67.7 256 92 C 256 106.883 248.609 120.037 237.3 128 C 248.609 135.963 256 149.117 256 164 C 256 188.301 236.301 208 212 208 C 210.583 208 209.182 207.93 207.799 207.799 C 207.93 209.182 208 210.583 208 212 C 208 236.301 188.301 256 164 256 C 149.117 256 135.963 248.609 128 237.3 C 120.037 248.609 106.883 256 92 256 C 67.7 256 48 236.301 48 212 C 48 210.583 48.07 209.182 48.2 207.799 C 46.804 207.932 45.402 207.999 44 208 C 19.7 208 0 188.301 0 164 C 0 149.118 7.39 135.963 18.7 128 C 7.39 120.037 0 106.882 0 92 C 0 67.7 19.7 48 44 48 C 45.417 48 46.818 48.07 48.2 48.2 C 48.07 46.818 48 45.417 48 44 C 48 19.7 67.7 0 92 0 C 106.882 0 120.037 7.39 128 18.7 C 135.963 7.39 149.118 0 164 0 Z M 128 69.3 C 120.037 80.61 106.883 88 92 88 C 90.583 88 89.182 87.93 87.799 87.799 C 87.932 89.195 87.999 90.597 88 92 C 88 106.883 80.61 120.037 69.3 128 C 80.61 135.963 88 149.117 88 164 C 88 165.417 87.93 166.818 87.799 168.2 C 89.182 168.069 90.583 168 92 168 C 106.882 168 120.037 175.39 128 186.699 C 135.963 175.39 149.118 168 164 168 C 165.417 168 166.818 168.069 168.2 168.2 C 168.067 166.804 168 165.402 168 164 C 168 149.118 175.39 135.963 186.699 128 C 175.39 120.037 168 106.882 168 92 C 168 90.583 168.069 89.182 168.2 87.799 C 166.804 87.932 165.402 87.999 164 88 C 149.117 88 135.963 80.61 128 69.3 Z" />
              </svg>

              <div className="relative mt-6 space-y-6">
                <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3.5 py-1 rounded-full">
                  Navigation
                </span>
                <nav className="flex flex-col gap-2 text-lg font-medium">
                  {MOBILE_LINKS.map((item) => (
                    <SheetClose key={item.label}>
                      <Link
                        href={item.href}
                        className="rounded-2xl px-3 py-2 text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="relative space-y-5 rounded-3xl bg-primary/10 p-5 text-center">
                <SheetClose>
                  <div className="flex items-center justify-center -space-x-2">
                    <Link
                      href="/assurances#produitsAssurances"
                      className="bg-primary text-sm font-medium px-5 h-11 rounded-full text-primary-foreground flex items-center pr-8"
                    >
                      Voir plus de produits
                    </Link>
                    <Link
                      href="/assurances#produitsAssurances"
                      aria-label="Voir plus de produits"
                      className="bg-primary flex items-center justify-center w-11 h-11 rounded-full text-primary-foreground shrink-0"
                    >
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </SheetClose>

                <p className="text-xs leading-relaxed text-foreground/70">
                  Nos conseillers en assurance sont là pour vous du lundi au vendredi, de 9h00 à 18h00 au{" "}
                  <a href="tel:0189711876" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                    <Phone className="h-3 w-3" />
                    01 89 71 60 57
                  </a>
                  .
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}