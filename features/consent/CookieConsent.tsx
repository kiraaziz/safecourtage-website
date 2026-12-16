"use client"

import { cn } from "cn"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, Cookie, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useId, useState } from "react"
import { type ConsentChoices, onOpenConsentPreferences, readConsent, saveConsent } from "./consent-store"

type View = "summary" | "settings"

const ALL_DENIED: ConsentChoices = { analytics: false, ads: false }
const ALL_GRANTED: ConsentChoices = { analytics: true, ads: true }

const CATEGORIES = [
  {
    key: "analytics",
    title: "Mesure d’audience",
    description:
      "Statistiques de visite anonymisées (Google Analytics) pour comprendre quelles pages vous sont utiles et améliorer le site.",
  },
  {
    key: "ads",
    title: "Publicité",
    description:
      "Mesure de l’efficacité de nos annonces Google Ads et affichage d’offres adaptées sur d’autres sites (Google).",
  },
] as const satisfies ReadonlyArray<{ key: keyof ConsentChoices; title: string; description: string }>

const EASE = [0.22, 1, 0.36, 1] as const

export function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<View>("summary")
  const [draft, setDraft] = useState<ConsentChoices>(ALL_DENIED)
  const titleId = useId()
  const descId = useId()

  useEffect(() => {
    if (!readConsent()) setOpen(true)
    return onOpenConsentPreferences(() => {
      const stored = readConsent()
      setDraft(stored ? { analytics: stored.analytics, ads: stored.ads } : ALL_DENIED)
      setView("settings")
      setOpen(true)
    })
  }, [])

  function decide(choices: ConsentChoices) {
    saveConsent(choices)
    setOpen(false)
  }

  return (
    <AnimatePresence onExitComplete={() => setView("summary")}>
      {open && (
        <motion.section
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          aria-describedby={descId}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24, transition: { duration: 0.2 } }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl sm:bottom-6"
        >
          <motion.div
            layout
            transition={{ layout: { duration: 0.35, ease: EASE } }}
            className="relative flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[28px] border border-violet/15 bg-white shadow-[0_24px_64px_-16px_rgba(43,16,85,0.35)]"
          >
            <div aria-hidden="true" className="h-1.5 w-full bg-linear-to-r from-violet via-cta to-sun" />

            <button
              type="button"
              onClick={() => decide(ALL_DENIED)}
              className="absolute top-5 right-4 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-slate-text transition-colors hover:bg-lavender hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/40"
            >
              Continuer sans accepter
              <X className="size-3.5" aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              {view === "summary" ? (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-y-auto px-5 pt-6 pb-5 sm:px-7 sm:pt-7 sm:pb-6"
                >
                  <div className="flex items-center gap-3 pr-40 max-sm:pr-0 max-sm:pt-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-lavender text-violet">
                      <Cookie className="size-6" aria-hidden="true" />
                    </span>
                    <h2 id={titleId} className="font-display text-xl font-bold text-navy">
                      Vos cookies, votre choix
                    </h2>
                  </div>

                  <p id={descId} className="mt-4 text-sm leading-relaxed text-slate-text">
                    Safe Courtage et ses partenaires (Google) utilisent des cookies pour mesurer l’audience du site et
                    l’efficacité de nos publicités. Les cookies nécessaires au fonctionnement du site, eux, sont
                    toujours actifs. Votre choix est conservé 13 mois et modifiable à tout moment via « Gestion des
                    cookies » en bas de page.{" "}
                    <Link
                      href="/cookies"
                      target="_blank"
                      rel="noopener"
                      className="font-semibold text-violet underline underline-offset-2"
                    >
                      En savoir plus
                    </Link>
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <ChoiceButton tone="neutral" onClick={() => decide(ALL_DENIED)}>
                      Tout refuser
                    </ChoiceButton>
                    <ChoiceButton tone="outline" onClick={() => setView("settings")} className="max-sm:order-last">
                      Personnaliser
                    </ChoiceButton>
                    <ChoiceButton tone="accept" onClick={() => decide(ALL_GRANTED)}>
                      Tout accepter
                    </ChoiceButton>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2 }}
                  className="flex min-h-0 flex-col"
                >
                  <div className="flex items-center gap-2 px-5 pt-6 pr-48 sm:px-7 sm:pt-7 max-sm:pr-5 max-sm:pt-14">
                    <button
                      type="button"
                      onClick={() => setView("summary")}
                      aria-label="Retour"
                      className="-ml-2 flex size-9 items-center justify-center rounded-full text-navy transition-colors hover:bg-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/40"
                    >
                      <ArrowLeft className="size-5" aria-hidden="true" />
                    </button>
                    <h2 id={titleId} className="font-display text-xl font-bold text-navy">
                      Personnaliser mes choix
                    </h2>
                  </div>
                  <p id={descId} className="px-5 pt-2 text-sm text-slate-text sm:px-7">
                    Activez uniquement les cookies que vous acceptez. Vous pourrez changer d’avis à tout moment.
                  </p>

                  <ul className="mt-4 min-h-0 flex-1 space-y-2.5 overflow-y-auto px-5 sm:px-7">
                    <li className="rounded-2xl border border-line bg-page p-4">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-sm font-bold text-navy">Cookies nécessaires</h3>
                        <span className="shrink-0 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-navy">
                          Toujours actifs
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-text">
                        Indispensables au fonctionnement du site : mémorisation de votre choix de cookies, sécurité et
                        conservation de votre devis le temps de votre visite.
                      </p>
                    </li>
                    {CATEGORIES.map((category) => (
                      <li key={category.key} className="rounded-2xl border border-line p-4">
                        <div className="flex items-center justify-between gap-4">
                          <h3 id={`${titleId}-${category.key}`} className="text-sm font-bold text-navy">
                            {category.title}
                          </h3>
                          <Switch
                            labelledBy={`${titleId}-${category.key}`}
                            checked={draft[category.key]}
                            onChange={(checked) => setDraft((prev) => ({ ...prev, [category.key]: checked }))}
                          />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-text">{category.description}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 gap-2.5 px-5 pt-4 pb-5 sm:grid-cols-3 sm:px-7 sm:pb-6">
                    <ChoiceButton tone="neutral" onClick={() => decide(ALL_DENIED)}>
                      Tout refuser
                    </ChoiceButton>
                    <ChoiceButton tone="outline" onClick={() => decide(draft)}>
                      Enregistrer
                    </ChoiceButton>
                    <ChoiceButton tone="accept" onClick={() => decide(ALL_GRANTED)}>
                      Tout accepter
                    </ChoiceButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}

const BUTTON_TONE = {
  // Refuse and accept share size and weight, as the CNIL requires.
  neutral: "bg-navy text-white hover:bg-navy-soft focus-visible:ring-navy/30",
  accept: "bg-cta text-cta-foreground hover:bg-cta-hover focus-visible:ring-cta/40",
  outline: "border-2 border-line bg-white text-navy hover:border-violet/40 hover:bg-lavender focus-visible:ring-violet/30",
} as const

function ChoiceButton({
  tone,
  className,
  ...props
}: React.ComponentProps<"button"> & { tone: keyof typeof BUTTON_TONE }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full px-5 text-sm font-bold transition-[background-color,border-color,transform] duration-200",
        "active:scale-[0.98] focus-visible:outline-none focus-visible:ring-3 motion-reduce:transform-none",
        BUTTON_TONE[tone],
        className
      )}
    />
  )
}

function Switch({
  checked,
  onChange,
  labelledBy,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  labelledBy: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-violet/30",
        checked ? "bg-violet" : "bg-navy/20"
      )}
    >
      <span className="sr-only">{checked ? "Activé" : "Désactivé"}</span>
      <motion.span
        aria-hidden="true"
        animate={{ x: checked ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="block size-6 rounded-full bg-white shadow-sm"
      />
    </button>
  )
}
