import { Phone } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/global/Logo"
import { CookieSettingsButton } from "@/features/consent/CookieSettingsButton"
import { SITE } from "@/lib/site"

const COLUMNS = [
  {
    title: "Particuliers",
    links: [
      { label: "Mutuelle santé", href: "/mutuelle-sante" },
      { label: "Assurance emprunteur", href: "/assurance-emprunteur" },
      { label: "Assurance habitation", href: "/assurance-habitation" },
      { label: "Assurance auto", href: "/assurance_auto" },
      { label: "Prévoyance", href: "/assurance-prevoyance" },
    ],
  },
  {
    title: "Professionnels",
    links: [
      { label: "Prévoyance TNS", href: "/prevoyance-tns" },
      { label: "Mutuelle collective", href: "/mutuelle-collective" },
      { label: "Véhicule pro, VTC, taxi", href: "/assurance-vehicule-pro" },
    ],
  },
  {
    title: "Le cabinet",
    links: [
      { label: "Qui sommes-nous", href: "/a-propos" },
      { label: "Guides pratiques", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Mentions légales", href: "/mentions-legales" },
    ],
  },
] as const

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100093246155390" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/safe-courtage-officielle" },
  { label: "Instagram", href: "https://www.instagram.com/safe_courtage_officielle/" },
] as const

/** Dark plum footer with the leaf motif. Server component: no client JS. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-[#d9c8f2]">
      <div aria-hidden="true" className="leaf-r pointer-events-none absolute -top-24 -right-24 size-80 bg-navy-soft" />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block rounded-md" aria-label="Safe Courtage, retour à l’accueil">
              <Logo tone="white" className="h-11" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Cabinet de courtage en assurance. Nos conseillers vous répondent du lundi au vendredi, de 9h à 18h.
            </p>
            <a
              href={SITE.phone.href}
              className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-navy-soft px-5 font-bold text-sun transition-colors hover:bg-[#46207f]"
            >
              <Phone className="size-4" aria-hidden="true" />
              {SITE.phone.display}
            </a>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-sans text-sm font-bold tracking-normal text-white">{column.title}</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-navy-soft pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Safe Courtage · Courtier en assurance
            {SITE.orias ? ` · ORIAS n° ${SITE.orias}` : ""} · Contrôlé par l’ACPR
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/cookies" className="hover:text-white">
            Politique cookies
          </Link>
          <CookieSettingsButton className="cursor-pointer hover:text-white" />
          <a
            href="https://call.safecourtage.fr/airCall"
            target="_blank"
            rel="nofollow noreferrer"
            className="hover:text-white"
          >
            Espace agents
          </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
