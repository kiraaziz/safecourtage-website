"use client"

import { CheckCircle2, Phone } from "lucide-react"
import Link from "next/link"
import { formatCallbackDate, isoDate } from "@/lib/quote/callback-days"
import { SITE } from "@/lib/site"
import type { FunnelState, QuoteFunnelApi } from "../use-quote-funnel"

/** "aujourd'hui", "demain" or "le lundi 21 décembre". */
function callbackDayPhrase(value: string): string {
  const now = new Date()
  if (value === isoDate(now)) return "aujourd'hui"
  if (value === isoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1))) return "demain"
  return `le ${formatCallbackDate(value)}`
}

function doneCopy({ contact, followUp, emailSent }: FunnelState): { title: string; text: string } {
  const name = contact.firstName
  if (followUp?.channel === "email") {
    return emailSent
      ? {
          title: `Merci ${name}, votre devis a été envoyé !`,
          text: `Vos formules ont été envoyées à ${contact.email}. Pensez à vérifier vos courriers indésirables. Un conseiller peut vous rappeler pour finaliser votre contrat.`,
        }
      : {
          title: `Merci ${name}, votre demande est enregistrée !`,
          text: `Nous n'avons pas pu envoyer l'e-mail pour le moment : un conseiller vous transmet votre devis à ${contact.email} très rapidement.`,
        }
  }
  const day = followUp?.channel === "callback" ? ` ${callbackDayPhrase(followUp.callbackDate)}` : ""
  return {
    title: `Merci ${name}, vous serez rappelé${day} !`,
    text: "Un conseiller Safe Courtage vous rappelle pour confirmer votre tarif et finaliser votre contrat.",
  }
}

export function FunnelDoneStep({ funnel }: { funnel: QuoteFunnelApi }) {
  const { state } = funnel
  const { reference } = state
  const copy = doneCopy(state)
  // Ad landing page funnels keep the visitor on the page: no way back into the site.
  const showHomeLink = funnel.entry === "site"

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-10 pb-16 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-8 text-center shadow-xl shadow-navy/5 sm:p-12">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-9" aria-hidden />
        </span>

        <h2 className="mt-5 text-2xl font-bold text-navy sm:text-3xl">
          {copy.title}
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm text-slate-text sm:text-base">
          {copy.text}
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
