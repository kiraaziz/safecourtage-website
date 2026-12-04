import "server-only"

import nodemailer, { type Transporter } from "nodemailer"
import { z } from "zod"
import { CHANNEL_LABELS } from "@/lib/attribution"
import { formatMonthlyPrice } from "@/lib/fake-comparator"
import { PRODUCTS } from "@/lib/quote/products"
import { CALLBACK_SLOTS } from "@/lib/quote/schema"
import type { CrmLeadPayload } from "@/server/crm/leads"

/* ── Environment ─────────────────────────────────────────────────── */

const alertEnvSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().min(1),
  SMTP_PASS: z.string().min(1),
  /** One or more comma-separated recipients, e.g. "commercial@safecourtage.fr". */
  LEAD_ALERT_TO: z.string().min(3),
  LEAD_ALERT_FROM: z.string().min(3),
  /** Base URL of the CRM lead page; the reference is appended, e.g. "https://extranet.safecourtage.fr/leads/". */
  CRM_LEAD_URL: z.url().optional(),
})

type AlertEnv = z.infer<typeof alertEnvSchema>

function readAlertEnv(): AlertEnv | null {
  const parsed = alertEnvSchema.safeParse({
    SMTP_HOST: process.env.SMTP_HOST || undefined,
    SMTP_PORT: process.env.SMTP_PORT || undefined,
    SMTP_USER: process.env.SMTP_USER || undefined,
    SMTP_PASS: process.env.SMTP_PASS || undefined,
    LEAD_ALERT_TO: process.env.LEAD_ALERT_TO || undefined,
    LEAD_ALERT_FROM: process.env.LEAD_ALERT_FROM || undefined,
    CRM_LEAD_URL: process.env.CRM_LEAD_URL || undefined,
  })
  return parsed.success ? parsed.data : null
}

let transporter: Transporter | null = null

function getTransporter(env: AlertEnv): Transporter {
  transporter ??= nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  })
  return transporter
}

/* ── Message ─────────────────────────────────────────────────────── */

const CALLBACK_LABELS: Record<string, string> = Object.fromEntries(CALLBACK_SLOTS.map((slot) => [slot.value, slot.label]))

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)
}

/** Strips CR/LF so visitor input can never inject extra mail headers through the subject. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

type Row = [label: string, value: string]

function buildRows(payload: CrmLeadPayload): Row[] {
  const { lead, quoteRequest, attribution } = payload
  const product = PRODUCTS[quoteRequest.insuranceType]
  const subject = product.subject.options.find((option) => option.value === quoteRequest.beneficiaries)
  const rows: Row[] = [
    ["Référence", payload.reference],
    ["Source", CHANNEL_LABELS[payload.channel]],
    ["Nom", `${lead.civility} ${lead.firstName} ${lead.lastName}`],
    ["Téléphone", lead.phone],
    ["E-mail", lead.email],
    ["Rappel souhaité", CALLBACK_LABELS[lead.preferredCallback] ?? lead.preferredCallback],
    ["Code postal", lead.postalCode],
    ["Assurance", product.label],
    ["À assurer", subject?.label ?? quoteRequest.beneficiaries],
    ["Année de naissance", quoteRequest.profile.birthYear],
  ]
  if (quoteRequest.selectedPlan) {
    rows.push(["Formule choisie", `${quoteRequest.selectedPlan.name} · ${formatMonthlyPrice(quoteRequest.selectedPlan.monthlyPrice)}/mois`])
  }
  if (attribution.utmCampaign) rows.push(["Campagne", attribution.utmCampaign])
  if (attribution.utmTerm) rows.push(["Mot-clé", attribution.utmTerm])
  if (attribution.landingPage) rows.push(["Page d’arrivée", attribution.landingPage])
  if (attribution.gclid) rows.push(["GCLID", attribution.gclid])
  return rows
}

function buildMessage(payload: CrmLeadPayload, env: AlertEnv) {
  const { lead, quoteRequest } = payload
  const product = PRODUCTS[quoteRequest.insuranceType].shortLabel
  const isPlanChoice = payload.stage === "plan-selected"
  const subject = oneLine(
    isPlanChoice
      ? `Formule choisie · ${product} · ${lead.firstName} ${lead.lastName} (${payload.reference})`
      : `Nouveau lead ${CHANNEL_LABELS[payload.channel]} · ${product} · ${lead.firstName} ${lead.lastName}`
  )
  const rows = buildRows(payload)
  const crmLink = env.CRM_LEAD_URL ? `${env.CRM_LEAD_URL}${encodeURIComponent(payload.reference)}` : null
  const intro = isPlanChoice
    ? "Le prospect a choisi une formule sur le comparateur."
    : "Un nouveau prospect vient de remplir le comparateur. Rappelez-le rapidement."

  const text = [intro, "", ...rows.map(([label, value]) => `${label} : ${value}`), crmLink ? `\nOuvrir dans le CRM : ${crmLink}` : ""].join("\n")

  const html = `<!doctype html><html lang="fr"><body style="margin:0;background:#fbf9ff;font-family:Arial,sans-serif;color:#2a1052">
<div style="max-width:560px;margin:0 auto;padding:24px">
  <p style="margin:0 0 16px;font-size:16px">${escapeHtml(intro)}</p>
  <table role="presentation" style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #ede5f8;border-radius:12px">
    ${rows
      .map(
        ([label, value]) =>
          `<tr><td style="padding:10px 14px;border-bottom:1px solid #ede5f8;color:#4b4458;font-size:14px;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:10px 14px;border-bottom:1px solid #ede5f8;font-size:14px;font-weight:bold">${escapeHtml(value)}</td></tr>`
      )
      .join("")}
  </table>
  <p style="margin:20px 0 0">
    <a href="tel:${escapeHtml(lead.phone.replace(/[^\d+]/g, ""))}" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#6b2fb3;color:#ffffff;text-decoration:none;font-weight:bold">Appeler ${escapeHtml(lead.firstName)}</a>
    ${crmLink ? `<a href="${escapeHtml(crmLink)}" style="display:inline-block;margin-left:8px;padding:12px 20px;border-radius:999px;background:#f4edff;color:#2a1052;text-decoration:none;font-weight:bold">Ouvrir dans le CRM</a>` : ""}
  </p>
</div></body></html>`

  return { subject, text, html }
}

/**
 * Emails the sales inbox about a lead. Never throws: a mail failure must not lose the lead,
 * which is already stored in the CRM at this point.
 */
export async function sendLeadAlert(payload: CrmLeadPayload): Promise<void> {
  const env = readAlertEnv()
  if (!env) {
    console.info("[lead-alert] SMTP/LEAD_ALERT_* not configured — email alert skipped.", { reference: payload.reference })
    return
  }
  try {
    const { subject, text, html } = buildMessage(payload, env)
    await getTransporter(env).sendMail({
      from: env.LEAD_ALERT_FROM,
      to: env.LEAD_ALERT_TO,
      replyTo: payload.lead.email,
      subject,
      text,
      html,
    })
  } catch (error) {
    console.error("[lead-alert] email failed:", error instanceof Error ? error.message : error, { reference: payload.reference })
  }
}
