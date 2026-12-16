"use client"

import { CheckCircle2, Phone } from "lucide-react"
import Link from "next/link"
import { SITE } from "@/lib/site"
import type { QuoteFunnelApi } from "../use-quote-funnel"

export function FunnelDoneStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state } = funnel
  const { contact, reference, contactIntent } = state
  // Ad landing page funnels keep the visitor on the page: no way back into the site.
  const showHomeLink = funnel.entry === "site"

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-10 pb-16 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-8 text-center shadow-xl shadow-navy/5 sm:p-12">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-9" aria-hidden />
        </span>

        <h2 className="mt-5 text-2xl font-bold text-navy sm:text-3xl">
          {contactIntent === "callback"
            ? `Merci ${contact.firstName}, vous serez rappelé !`
            : `Merci ${contact.firstName}, votre devis a été envoyé !`}
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm text-slate-text sm:text-base">
          {contactIntent === "callback"
            ? "Un conseiller Safe Courtage vous rappelle pour confirmer votre tarif et finaliser votre contrat."
            : `Votre simulation a été envoyée à ${contact.email}. Un conseiller peut vous rappeler pour finaliser votre contrat.`}
        </p>

        {reference && (
          <p className="mt-4 text-sm text-slate-text">
            Référence :{" "}
            <span className="rounded-md bg-lavender px-2 py-1 font-mono font-semibold text-violet">{reference}</span>
          </p>
        )}

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={SITE.phone.href}
            className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#561f96]"
          >
            <Phone className="size-4" aria-hidden />
            Appeler maintenant
          </a>
          {showHomeLink && (
            <Link href="/" className="text-sm font-semibold text-violet underline-offset-4 hover:underline">
              Retour à l'accueil
            </Link>
          )}
        </div>

        <p className="mt-8 text-[11px] text-slate-text">* Tarif indicatif simulé, confirmé par votre conseiller.</p>
      </div>
    </div>
  )
}
