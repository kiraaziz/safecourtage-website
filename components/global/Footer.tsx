"use client"

import { FormEvent } from "react"
import Link from "next/link"
import { Mail, ArrowUpRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100093246155390" },
  { label: "Twitter", href: "https://twitter.com/SafeCourtageFr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/safe-courtage-officielle" },
  { label: "Instagram", href: "https://www.instagram.com/safe_courtage_officielle/" },
]

const PRIMARY_LINKS = [
  { label: "Accueil", href: "https://safecourtage.fr/" },
  { label: "Devis", href: "https://safecourtage.fr/devis" },
  { label: "Contact", href: "https://safecourtage.fr/contact" },
  { label: "À propos", href: "https://safecourtage.fr/a-propos" },
]

const OFFER_LINKS = [
  { label: "Prévoyance TNS", href: "https://safecourtage.fr/prevoyance-tns" },
  { label: "Mutuelle Santé", href: "https://safecourtage.fr/mutuelle-sante-2" },
]

const LEGAL_LINKS = [
  { label: "Plan du site", href: "https://safecourtage.fr/plan-du-site" },
  { label: "Qui sommes-nous", href: "https://safecourtage.fr/qui-sommes-nous" },
  { label: "Mentions légales", href: "https://safecourtage.fr/privacy-policy" },
]

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Footer() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <footer className="relative overflow-hidden border-t border-primary/15 bg-background">
      <motion.svg
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1.25 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className="pointer-events-none absolute -left-20 -bottom-20 sm:-left-24 sm:-bottom-24 w-44 h-44 sm:w-64 sm:h-64 fill-primary/15"
        fill="none"
      >
        <path d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z" />
      </motion.svg>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12"
        >
          <motion.div
            variants={columnVariants}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-4xl bg-primary/20 p-6 sm:p-8 lg:col-span-4"
          >
            <div className="space-y-4">
              <a href="https://wpmet.com/plugin/elementskit/" className="inline-block">
                <img
                  src="https://safecourtage.fr/wp-content/uploads/2023/01/logo-2.png"
                  alt="safe courtage logo"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </a>
              <p className="text-xs sm:text-sm leading-relaxed text-foreground/75">
                Notre équipe d’experts vous aide à trouver l’assurance qui vous convient et assure votre remboursement risque
              </p>
            </div>

            <div className="relative mt-6 sm:mt-8 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group/social inline-flex items-center gap-1 rounded-full bg-background/80 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={columnVariants}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-4xl bg-foreground/5 p-6 sm:p-8 lg:col-span-4"
          >
            <div className="space-y-5">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
                Liens utiles
              </span>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <ul className="divide-y divide-primary/10">
                  {PRIMARY_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-2 text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <ul className="divide-y divide-primary/10">
                  {OFFER_LINKS.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block py-2 text-foreground/80 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="mt-6 sm:mt-8 rounded-2xl bg-background/80 p-3.5 sm:p-4 text-xs text-foreground/75"
            >
              <a
                href="https://call.safecourtage.fr/airCall"
                target="_blank"
                rel="nofollow noreferrer"
                className="group/agent inline-flex items-center justify-between gap-2 w-full transition-colors hover:text-primary"
              >
                <span>
                  Pour les agents Safe Courtage : <strong className="font-semibold text-foreground">Se connecter</strong>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover/agent:translate-x-0.5 group-hover/agent:-translate-y-0.5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={columnVariants}
            whileHover={{ y: -4, transition: { duration: 0.25 } }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl sm:rounded-4xl bg-muted/20 border border-primary/20 p-6 sm:p-8 lg:col-span-4"
          >
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
                Inscrivez-vous
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-foreground/75">
                Ne manquez pas nos futures mises à jour ! Abonnez-vous aujourd’hui !
              </p>

              <form onSubmit={handleSubmit} className="flex items-center -space-x-2 pt-1">
                <input
                  type="email"
                  name="email"
                  placeholder="Your mail here"
                  required
                  className="h-11 sm:h-12 w-full rounded-full border border-primary/20 bg-background px-4 sm:px-5 pr-12 text-xs sm:text-sm outline-none transition-colors placeholder:text-foreground/45 focus:border-primary"
                />
                <motion.button
                  type="submit"
                  aria-label="Subscribe"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </form>
            </div>

            <ul className="mt-6 sm:mt-8 divide-y divide-primary/10 text-xs sm:text-sm">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block py-1.5 text-foreground/75 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="border-t border-primary/15 py-5 text-center text-xs text-foreground/60 lg:text-left"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          ©2023.Safe Courtage. tous droits réservés
        </div>
      </motion.div>
    </footer>
  )
}