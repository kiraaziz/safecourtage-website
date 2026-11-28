"use client"

import Link from "next/link"
import { Search, Menu, ChevronDown, ArrowUpRight, Phone } from "lucide-react"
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
      { label: "Mutuelle Santé", href: "https://safecourtage.fr/mutuelle-sante" },
      { label: "Indemnités journalières Hospitalières", href: "https://safecourtage.fr/assurance-ijh" },
      { label: "Placement retraite (Epargne retraite)", href: "https://safecourtage.fr/plan-epargne-retraite-per" },
      { label: "Assurance Obsèque", href: "https://safecourtage.fr/assurance-obseques" },
      { label: "et" },
      { label: "Décès", href: "https://safecourtage.fr/assurance-deces" },
      { label: "Garantie accident de la vie", href: "https://safecourtage.fr/assurance-accident-de-la-vie" },
      { label: "Assurance emprunteur", href: "https://safecourtage.fr/assurance-emprunteur" },
      { label: "Assurance prévoyance", href: "https://safecourtage.fr/assurance-prevoyance" },
      { label: "Protection juridique", href: "https://safecourtage.fr/assurance_juridique" },
      { label: "Assurance voyage", href: "https://safecourtage.fr/comment-opter-pour-une-assurance-assurance-voyage" },
    ],
  },
  {
    title: "Animaux",
    items: [
      { label: "Assurance animaux", href: "https://safecourtage.fr/assurance_animaux" },
    ],
  },
  {
    title: "Habitation",
    items: [
      { label: "Assurance habitation", href: "https://safecourtage.fr/assurance-habitation" },
    ],
  },
]

const AUTO_ITEMS = [
  { label: "Auto", href: "https://safecourtage.fr/assurance_auto" },
  { label: "Auto temporaire", href: "https://safecourtage.fr/assurance-temporaire-auto" },
  { label: "Camping-car", href: "https://safecourtage.fr/assurance-camping-car" },
  { label: "Caravane", href: "https://safecourtage.fr/assurance-caravane" },
  { label: "Moto", href: "https://safecourtage.fr/assurance-moto" },
  { label: "Scooter", href: "https://safecourtage.fr/assurance-scooter" },
  { label: "Vélo", href: "https://safecourtage.fr/assurance-velo-en-france" },
  { label: "Trottinette", href: "https://safecourtage.fr/assurance-trottinette-en-france" },
  { label: "Véhicule sans permis", href: "https://safecourtage.fr/assurance-vehicule-sans-permis" },
]

const PRO_GROUPS = [
  {
    title: "Auto pro",
    items: [
      { label: "Assurance véhicule pro", href: "https://safecourtage.fr/assurance-vehicule-pro" },
      { label: "Assurance VTC", href: "https://safecourtage.fr/assurance-vtc-france" },
      { label: "Assurance Taxi", href: "https://safecourtage.fr/assurance-taxi" },
    ],
  },
  {
    title: "Assurances collectives",
    items: [
      { label: "Mutuelle collective", href: "https://safecourtage.fr/mutuelle-collective" },
      { label: "Prévoyance collective", href: "https://safecourtage.fr/prevoyance-entreprise" },
    ],
  },
]

const MOBILE_LINKS = [
  { label: "Accueil", href: "https://safecourtage.fr" },
  { label: "Mutuelle santé", href: "https://safecourtage.fr/mutuelle-sante" },
  { label: "Assurance Auto", href: "https://safecourtage.fr/assurance_auto" },
  { label: "Assurance emprunteur", href: "https://safecourtage.fr/assurance-emprunteur" },
  { label: "Placement retraite", href: "https://safecourtage.fr/plan-epargne-retraite-per" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="https://safecourtage.fr/" className="shrink-0">
          <img
            src="https://safecourtage.fr/wp-content/uploads/2023/01/logo-2.png"
            alt="safe courtage logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <Link
            href="https://safecourtage.fr/"
            className="transition-colors hover:text-primary"
          >
            Accueil
          </Link>

          <div className="group relative">
            <Link
              href="https://safecourtage.fr/assurances"
              className="inline-flex items-center gap-1.5 py-6 transition-colors hover:text-primary"
            >
              <span>Assurances</span>
              <ChevronDown className="h-4 w-4 text-primary transition-transform duration-200 group-hover:rotate-180" />
            </Link>

            <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 fixed left-1/2 top-20 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 overflow-hidden rounded-4xl border border-primary/20 bg-background p-8 shadow-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -right-24 -bottom-24 fill-primary/10 scale-125"
                width="256"
                height="256"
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

                  <div className="space-y-4 rounded-2xl bg-background/80 p-5 text-center backdrop-blur-sm">
                    <div className="flex items-center justify-center -space-x-2">
                      <Link
                        href="https://safecourtage.fr/comparateur-assurance-nos-produits-assurance#produitsAssurances"
                        className="bg-primary text-sm font-medium px-5 h-11 rounded-full text-primary-foreground flex items-center pr-8"
                      >
                        Voir plus de produits
                      </Link>
                      <Link
                        href="https://safecourtage.fr/comparateur-assurance-nos-produits-assurance#produitsAssurances"
                        aria-label="Voir plus de produits"
                        className="bg-primary flex items-center justify-center w-11 h-11 rounded-full text-primary-foreground"
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>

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
            </div>
          </div>

          <Link
            href="https://safecourtage.fr/blog"
            className="transition-colors hover:text-primary"
          >
            Guides pratiques
          </Link>
          <Link
            href="https://safecourtage.fr/a-propos"
            className="transition-colors hover:text-primary"
          >
            À propos
          </Link>
          <Link
            href="https://safecourtage.fr/contact"
            className="transition-colors hover:text-primary"
          >
            Contact
          </Link>
        </nav>
        <div />
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="https://safecourtage.fr/contact/"
            className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground"
          >
            Contactez-nous
          </Link>

          <Sheet>
            <SheetTrigger>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between overflow-hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -right-16 -bottom-16 fill-primary/15 scale-110"
                width="256"
                height="256"
                fill="none"
              >
                <path d="M 164 0 C 188.301 0 208 19.7 208 44 C 208 45.417 207.93 46.818 207.799 48.2 C 209.182 48.07 210.583 48 212 48 C 236.301 48 256 67.7 256 92 C 256 106.883 248.609 120.037 237.3 128 C 248.609 135.963 256 149.117 256 164 C 256 188.301 236.301 208 212 208 C 210.583 208 209.182 207.93 207.799 207.799 C 207.93 209.182 208 210.583 208 212 C 208 236.301 188.301 256 164 256 C 149.117 256 135.963 248.609 128 237.3 C 120.037 248.609 106.883 256 92 256 C 67.7 256 48 236.301 48 212 C 48 210.583 48.07 209.182 48.2 207.799 C 46.804 207.932 45.402 207.999 44 208 C 19.7 208 0 188.301 0 164 C 0 149.118 7.39 135.963 18.7 128 C 7.39 120.037 0 106.882 0 92 C 0 67.7 19.7 48 44 48 C 45.417 48 46.818 48.07 48.2 48.2 C 48.07 46.818 48 45.417 48 44 C 48 19.7 67.7 0 92 0 C 106.882 0 120.037 7.39 128 18.7 C 135.963 7.39 149.118 0 164 0 Z M 128 69.3 C 120.037 80.61 106.883 88 92 88 C 90.583 88 89.182 87.93 87.799 87.799 C 87.932 89.195 87.999 90.597 88 92 C 88 106.883 80.61 120.037 69.3 128 C 80.61 135.963 88 149.117 88 164 C 88 165.417 87.93 166.818 87.799 168.2 C 89.182 168.069 90.583 168 92 168 C 106.882 168 120.037 175.39 128 186.699 C 135.963 175.39 149.118 168 164 168 C 165.417 168 166.818 168.069 168.2 168.2 C 168.067 166.804 168 165.402 168 164 C 168 149.118 175.39 135.963 186.699 128 C 175.39 120.037 168 106.882 168 92 C 168 90.583 168.069 89.182 168.2 87.799 C 166.804 87.932 165.402 87.999 164 88 C 149.117 88 135.963 80.61 128 69.3 Z" />
              </svg>

              <div className="relative mt-6 space-y-6">
                <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3.5 py-1 rounded-full">
                  Navigation
                </span>
                <nav className="flex flex-col gap-3 text-lg font-medium">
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
                      href="https://safecourtage.fr/assurances#produitsAssurances"
                      className="bg-primary text-sm font-medium px-5 h-11 rounded-full text-primary-foreground flex items-center pr-8"
                    >
                      Voir plus de produits
                    </Link>
                    <Link
                      href="https://safecourtage.fr/assurances#produitsAssurances"
                      aria-label="Voir plus de produits"
                      className="bg-primary flex items-center justify-center w-11 h-11 rounded-full text-primary-foreground"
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
    </header>
  )
}