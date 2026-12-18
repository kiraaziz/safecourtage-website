import "server-only"

import { formatMonthlyPrice, type SimulatedOffer } from "@/lib/fake-comparator"
import { PRODUCTS } from "@/lib/quote/products"
import { SITE } from "@/lib/site"
import type { CrmLeadPayload } from "@/server/crm/leads"
import { escapeHtml, getTransporter, oneLine, readSmtpEnv } from "./mailer"

const DISCLAIMER =
  "Tarifs indicatifs issus d'une simulation : ils seront confirmés par votre conseiller Safe Courtage selon votre situation."

function offerLines(offer: SimulatedOffer): string[] {
  return [
    `${offer.name} : ${formatMonthlyPrice(offer.monthlyPrice)} / mois`,
    ...offer.coverage.map((item) => `  - ${item.label} : ${item.display}`),
  ]
}

function offerHtml(offer: SimulatedOffer, chosen: boolean): string {
  const border = chosen ? "#6b2fb3" : "#ede5f8"
  const badge = chosen
    ? `<span style="display:inline-block;margin-bottom:6px;padding:2px 10px;border-radius:999px;background:#6b2fb3;color:#ffffff;font-size:12px;font-weight:bold">Votre choix</span><br>`
    : ""
  const rows = offer.coverage
    .map(
      (item) =>
        `<tr><td style="padding:4px 0;font-size:13px;color:#4b4458">${escapeHtml(item.label)}</td><td style="padding:4px 0;font-size:13px;font-weight:bold;text-align:right">${escapeHtml(item.display)}</td></tr>`,
    )
    .join("")
  return `<div style="margin:0 0 12px;padding:16px;border:2px solid ${border};border-radius:12px;background:#ffffff">
  ${badge}<strong style="font-size:16px">${escapeHtml(offer.name)}</strong>
  <p style="margin:4px 0 8px;font-size:22px;font-weight:bold">${escapeHtml(formatMonthlyPrice(offer.monthlyPrice))}<span style="font-size:13px;font-weight:normal"> / mois*</span></p>
  <table role="presentation" style="width:100%;border-collapse:collapse">${rows}</table>
</div>`
}

export type QuoteEmailResult = "sent" | "skipped" | "failed"

/** Emails the visitor their simulated offers, the chosen one first. Never throws. */
export async function sendQuoteEmail(payload: CrmLeadPayload): Promise<QuoteEmailResult> {
  const env = readSmtpEnv()
  if (!env) {
    console.info("[quote-email] SMTP not configured — quote email skipped.", { reference: payload.reference })
    return "skipped"
  }
  const { lead, quoteRequest } = payload
  const chosen = quoteRequest.selectedPlan
  const offers = chosen
    ? [chosen, ...quoteRequest.simulatedOffers.filter((offer) => offer.id !== chosen.id)]
    : quoteRequest.simulatedOffers
  const product = PRODUCTS[quoteRequest.insuranceType].label
  const subject = oneLine(`Votre devis ${product} – Safe Courtage (${payload.reference})`)
  const intro = `Bonjour ${lead.firstName}, voici les formules simulées pour votre ${product.toLowerCase()}.`

  const text = [
    intro,
    "",
    ...offers.flatMap((offer) => [...offerLines(offer), ""]),
    `Référence : ${payload.reference}`,
    `Une question ? Appelez-nous au ${SITE.phone.display}, ${SITE.hours}.`,
    "",
    `* ${DISCLAIMER}`,
  ].join("\n")

  const html = `<!doctype html><html lang="fr"><body style="margin:0;background:#fbf9ff;font-family:Arial,sans-serif;color:#2a1052">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <p style="margin:0 0 16px;font-size:16px">${escapeHtml(intro)}</p>
  ${offers.map((offer) => offerHtml(offer, offer.id === chosen?.id)).join("")}
  <p style="margin:16px 0 4px;font-size:14px">Référence : <strong>${escapeHtml(payload.reference)}</strong></p>
  <p style="margin:0 0 20px;font-size:14px">Une question ? Un conseiller vous répond ${escapeHtml(SITE.hours)}.</p>
  <a href="${escapeHtml(SITE.phone.href)}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#6b2fb3;color:#ffffff;text-decoration:none;font-weight:bold">Appeler le ${escapeHtml(SITE.phone.display)}</a>
  <p style="margin:24px 0 0;font-size:11px;color:#4b4458">* ${escapeHtml(DISCLAIMER)}</p>
</div></body></html>`

  try {
    await getTransporter(env).sendMail({ from: env.LEAD_ALERT_FROM, to: lead.email, subject, text, html })
    return "sent"
  } catch (error) {
    console.error("[quote-email] failed:", error instanceof Error ? error.message : error, { reference: payload.reference })
    return "failed"
  }
}
