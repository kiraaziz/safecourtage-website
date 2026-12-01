"use client"

import { cn } from "cn"
import { CheckCircle2, ChevronDown, Loader2, MapPin, PencilLine, Phone, SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { formatMonthlyPrice, type OfferId, simulateOffers } from "@/lib/fake-comparator"
import { COVERAGE_LEVEL_LABELS, COVERAGE_LEVELS, type CoverageLevel, PRODUCTS } from "@/lib/quote/products"
import { CALLBACK_SLOTS } from "@/lib/quote/schema"
import { OfferCard } from "./components/OfferCard"
import { SimulationNotice } from "./components/primitives"
import { postLead, readQuoteResult, type StoredQuoteResult, saveQuoteResult } from "./lead-client"

type Selection =
  | { status: "idle" }
  | { status: "sending"; planId: OfferId }
  | { status: "chosen"; planId: OfferId }
  | { status: "error"; message: string }

type LoadState = { status: "loading" } | { status: "ready"; result: StoredQuoteResult }

export function ComparatorResults() {
  const router = useRouter()
  const [load, setLoad] = useState<LoadState>({ status: "loading" })
  const [selection, setSelection] = useState<Selection>({ status: "idle" })

  // sessionStorage only exists in the browser: read it after mount.
  useEffect(() => {
    const result = readQuoteResult()
    if (result) setLoad({ status: "ready", result })
    else router.replace("/devis")
  }, [router])

  if (load.status === "loading") {
    return (
      <output className="flex min-h-[60dvh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-violet" aria-hidden />
        <span className="sr-only">Chargement de vos résultats…</span>
      </output>
    )
  }

  return <Results result={load.result} selection={selection} setSelection={setSelection} />
}

function Results({
  result,
  selection,
  setSelection,
}: {
  result: StoredQuoteResult
  selection: Selection
  setSelection: (selection: Selection) => void
}) {
  const { lead, quoteRequest } = result.payload
  const product = PRODUCTS[quoteRequest.insuranceType]
  const [coverageNeeds, setCoverageNeeds] = useState<Record<string, CoverageLevel>>(quoteRequest.coverageNeeds)

  const offers = useMemo(
    () =>
      simulateOffers({
        insuranceType: quoteRequest.insuranceType,
        beneficiaries: quoteRequest.beneficiaries,
        birthYear: Number(quoteRequest.profile.birthYear),
        spouseBirthYear: quoteRequest.profile.spouseBirthYear ? Number(quoteRequest.profile.spouseBirthYear) : undefined,
        regimeSocial: quoteRequest.profile.regimeSocial,
        postalCode: lead.postalCode,
        coverageNeeds,
        referenceYear: new Date().getFullYear(),
      }),
    [quoteRequest, lead.postalCode, coverageNeeds],
  )

  const subjectLabel = product.subject.options.find((option) => option.value === quoteRequest.beneficiaries)?.label
  const situationLabel = product.situation.options.find((option) => option.value === quoteRequest.profile.regimeSocial)
    ?.label
  const callbackLabel = CALLBACK_SLOTS.find((slot) => slot.value === lead.preferredCallback)?.label

  const choose = async (planId: OfferId) => {
    setSelection({ status: "sending", planId })
    const payload = { ...result.payload, quoteRequest: { ...quoteRequest, coverageNeeds } }
    const response = await postLead(payload, { selectedPlanId: planId, reference: result.reference })
    if (response.status === "error") {
      setSelection({ status: "error", message: response.message })
      return
    }
    saveQuoteResult({ reference: result.reference, payload })
    setSelection({ status: "chosen", planId })
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const chosen = selection.status === "chosen" ? offers.find((offer) => offer.id === selection.planId) : undefined

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Recap banner */}
      <div className="relative overflow-hidden rounded-3xl bg-navy px-5 py-5 text-white sm:px-8 sm:py-6">
        <div className="absolute -top-20 -right-16 size-56 rounded-full bg-violet/40 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-violet-200 uppercase">{product.label}</p>
            <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              {chosen ? `Merci ${lead.firstName}, c'est noté !` : `${lead.firstName}, voici vos 3 formules`}
            </h1>
            <ul className="mt-3 flex flex-wrap gap-2 text-xs">
              {[subjectLabel, situationLabel].filter(Boolean).map((label) => (
                <li key={label} className="rounded-full bg-white/10 px-3 py-1">
                  {label}
                </li>
              ))}
              <li className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1">
                <MapPin className="size-3" aria-hidden />
                {lead.postalCode}
              </li>
            </ul>
          </div>
          <Link
            href={`/devis?type=${quoteRequest.insuranceType}`}
            className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-violet-200 underline-offset-4 hover:underline sm:self-center"
          >
            <PencilLine className="size-4" aria-hidden />
            Refaire une simulation
          </Link>
        </div>
      </div>

      {chosen ? (
        <section className="rounded-3xl border border-border bg-white p-6 text-center shadow-xl shadow-navy/5 sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="size-8" aria-hidden />
          </span>
          <h2 className="mt-4 text-2xl font-bold">
            {chosen.name} · {formatMonthlyPrice(chosen.monthlyPrice)}
            <span className="text-base font-medium text-slate-text">/mois*</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-text sm:text-base">
            Un conseiller Safe Courtage vous rappelle pour confirmer votre tarif et finaliser votre contrat.
            {callbackLabel && (
              <>
                {" "}
                Créneau choisi : <strong className="text-navy">{callbackLabel}</strong>.
              </>
            )}
          </p>
          <p className="mt-4 text-sm text-slate-text">
            Référence :{" "}
            <span className="rounded-md bg-lavender px-2 py-1 font-mono font-semibold text-violet">
              {result.reference}
            </span>
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setSelection({ status: "idle" })}
              className="text-sm font-semibold text-violet underline-offset-4 hover:underline"
            >
              Revoir les formules
            </button>
            <a
              href="tel:0189711876"
              className="inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-semibold text-cta-foreground hover:bg-cta-hover"
            >
              <Phone className="size-4" aria-hidden />
              01 89 71 18 76
            </a>
          </div>
          <p className="mt-6 text-[11px] text-slate-text">* Tarif indicatif simulé, confirmé par votre conseiller.</p>
        </section>
      ) : (
        <>
          <SimulationNotice />

          <details className="group rounded-2xl border border-border bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-navy sm:px-5">
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="size-4 text-violet" aria-hidden />
                Ajuster mes garanties
              </span>
              <ChevronDown className="size-4 text-violet transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="grid grid-cols-1 gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-5">
              {product.coverage.map((category) => {
                const current = coverageNeeds[category.key] ?? "moyen"
                return (
                  <fieldset key={category.key}>
                    <legend className="mb-1.5 flex w-full justify-between text-sm font-semibold text-navy">
                      {category.label}
                    </legend>
                    <div className="grid grid-cols-4 gap-1 rounded-full bg-lavender p-1">
                      {COVERAGE_LEVELS.map((level) => {
                        const checked = current === level
                        return (
                          <label
                            key={level}
                            className={cn(
                              "cursor-pointer rounded-full py-1.5 text-center text-xs font-semibold transition-colors has-focus-visible:ring-2 has-focus-visible:ring-violet/40",
                              checked ? "bg-violet text-white" : "text-slate-text hover:text-violet",
                            )}
                          >
                            <input
                              type="radio"
                              name={`adjust-${category.key}`}
                              value={level}
                              checked={checked}
                              onChange={() => setCoverageNeeds((prev) => ({ ...prev, [category.key]: level }))}
                              className="sr-only"
                            />
                            {COVERAGE_LEVEL_LABELS[level]}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>
                )
              })}
            </div>
          </details>

          {selection.status === "error" && (
            <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
              {selection.message}
            </p>
          )}

          <section aria-label="Formules simulées" className="grid grid-cols-1 gap-4 pt-3 md:grid-cols-3">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                pending={selection.status === "sending" && selection.planId === offer.id}
                disabled={selection.status === "sending"}
                onChoose={() => void choose(offer.id)}
              />
            ))}
          </section>
        </>
      )}
    </div>
  )
}
