"use client"

import { FormEvent } from "react"
import Link from "next/link"
import { Mail, ArrowUpRight } from "lucide-react"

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

export function Footer() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <footer className="relative overflow-hidden border-t border-primary/15 bg-background">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -left-24 -bottom-24 fill-primary/15 scale-125"
        width="256"
        height="256"
        fill="none"
      >
        <path d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-4xl bg-primary/20 p-8 md:col-span-4">
            <div className="space-y-4">
              <a href="https://wpmet.com/plugin/elementskit/" className="inline-block">
                <img
                  src="https://safecourtage.fr/wp-content/uploads/2023/01/logo-2.png"
                  alt="safe courtage logo"
                  className="h-11 w-auto object-contain"
                />
              </a>
              <p className="text-sm leading-relaxed text-foreground/75">
                Notre équipe d’experts vous aide à trouver l’assurance qui vous convient et assure votre remboursement risque
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex items-center gap-1 rounded-full bg-background/80 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-4xl bg-foreground/5 p-8 md:col-span-4">
            <div className="space-y-5">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
                Liens utiles
              </span>

              <div className="grid grid-cols-2 gap-4 text-sm">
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

            <div className="mt-8 rounded-2xl bg-background/80 p-4 text-xs text-foreground/75">
              <a
                href="https://call.safecourtage.fr/airCall"
                target="_blank"
                rel="nofollow noreferrer"
                className="inline-flex items-center justify-between w-full transition-colors hover:text-primary"
              >
                <span>
                  Pour les agents Safe Courtage : <strong className="font-semibold text-foreground">Se connecter</strong>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" />
              </a>
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-4xl bg-muted/20 border border-primary/20 p-8 md:col-span-4">
            <div className="space-y-4">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-medium text-primary">
                Inscrivez-vous
              </span>
              <p className="text-sm leading-relaxed text-foreground/75">
                Ne manquez pas nos futures mises à jour ! Abonnez-vous aujourd’hui !
              </p>

              <form onSubmit={handleSubmit} className="flex items-center -space-x-2 pt-1">
                <input
                  type="email"
                  name="email"
                  placeholder="Your mail here"
                  required
                  className="h-12 w-full rounded-full border border-primary/20 bg-background px-5 pr-12 text-sm outline-none transition-colors placeholder:text-foreground/45 focus:border-primary"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <ul className="mt-8 divide-y divide-primary/10 text-sm">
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
          </div>
        </div>
      </div>

      <div className="border-t border-primary/15 py-5 text-center text-xs text-foreground/60 md:text-left">
        <div className="mx-auto max-w-6xl px-4">
          ©2023.Safe Courtage. tous droits réservés
        </div>
      </div>
    </footer>
  )
}