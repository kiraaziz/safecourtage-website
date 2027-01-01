import "server-only"

import { z } from "zod"
import { type Attribution, CHANNEL_LABELS } from "@/lib/attribution"
import { formatEuro as formatLoanEuro, formatMonthly } from "@/lib/emprunteur/estimate"
import { formatMonthlyPrice } from "@/lib/fake-comparator"
import { formatEuro as formatHomeEuro, formatMonthly as formatHomeMonthly } from "@/lib/habitation/estimate"
import { formatEuro, formatRate } from "@/lib/per/simulation"
import { PRODUCTS } from "@/lib/quote/products"
import { CALLBACK_SLOTS } from "@/lib/quote/schema"
import type { HomeLeadPayload } from "@/server/crm/home-leads"
import type { CrmLeadPayload } from "@/server/crm/leads"
import type { LoanLeadPayload } from "@/server/crm/loan-leads"
import type { PerLeadPayload } from "@/server/crm/per-leads"
import { escapeHtml, getTransporter, oneLine, readSmtpEnv, type SmtpEnv } from "./mailer"

/* ── Environment ─────────────────────────────────────────────────── */

const alertEnvSchema = z.object({
  /** One or more comma-separated recipients, e.g. "commercial@safecourtage.fr". */
  LEAD_ALERT_TO: z.string().min(3),
  /** Base URL of the CRM lead page; the reference is appended, e.g. "https://extranet.safecourtage.fr/leads/". */
  CRM_LEAD_URL: z.url().optional(),
})

type AlertEnv = SmtpEnv & z.infer<typeof alertEnvSchema>

function readAlertEnv(): AlertEnv | null {
  const smtp = readSmtpEnv()
  const parsed = alertEnvSchema.safeParse({
    LEAD_ALERT_TO: process.env.LEAD_ALERT_TO || undefined,
    CRM_LEAD_URL: process.env.CRM_LEAD_URL || undefined,
  })
  return smtp && parsed.success ? { ...smtp, ...parsed.data } : null
}

/* ── Message ─────────────────────────────────────────────────────── */

const CALLBACK_LABELS: Record<string, string> = Object.fromEntries(CALLBACK_SLOTS.map((slot) => [slot.value, slot.label]))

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
    ["Code postal", lead.postalCode],
    ["Assurance", product.label],
    // Car quotes list every extranet answer; other products keep the short profile.
    ...(quoteRequest.autoSummary
      ? quoteRequest.autoSummary.map(({ label, value }): Row => [label, value])
      : ([
          ["À assurer", subject?.label ?? quoteRequest.beneficiaries],
          ["Année de naissance", quoteRequest.profile.birthYear],
        ] satisfies Row[])),
  ]
  if (quoteRequest.selectedPlan) {
    rows.push(["Formule choisie", `${quoteRequest.selectedPlan.name} · ${formatMonthlyPrice(quoteRequest.selectedPlan.monthlyPrice)}/mois`])
  }
  if (payload.followUp?.channel === "callback") {
    rows.push(["Rappel demandé", CALLBACK_LABELS[payload.followUp.callbackSlot] ?? payload.followUp.callbackSlot])
  } else if (payload.followUp?.channel === "email") {
    rows.push(["Suite demandée", `Devis envoyé par e-mail à ${lead.email}`])
  } else {
    rows.push(["Rappel souhaité", CALLBACK_LABELS[lead.preferredCallback] ?? lead.preferredCallback])
  }
  if (lead.comment) rows.push(["Commentaire", lead.comment])
  return [...rows, ...attributionRows(attribution)]
}

function attributionRows(attribution: Attribution): Row[] {
  const rows: Row[] = []
  if (attribution.utmCampaign) rows.push(["Campagne", attribution.utmCampaign])
  if (attribution.utmTerm) rows.push(["Mot-clé", attribution.utmTerm])
  if (attribution.landingPage) rows.push(["Page d’arrivée", attribution.landingPage])
  if (attribution.gclid) rows.push(["GCLID", attribution.gclid])
  return rows
}

/** What one alert says, whatever the kind of lead. */
type AlertContent = {
  /** Subject without the fallback prefix. */
  subject: string
  /** First line when the lead is safely in the CRM. */
  intro: string
  rows: Row[]
  firstName: string
  phone: string
  /** Visitor's email, for "Reply" (none for the PER simulator). */
  replyTo?: string
}

function quoteAlert(payload: CrmLeadPayload): AlertContent {
  const { lead, quoteRequest } = payload
  const product = PRODUCTS[quoteRequest.insuranceType].shortLabel
  const isPlanChoice = payload.stage === "plan-selected"
  return {
    subject: isPlanChoice
      ? `Formule choisie · ${product} · ${lead.firstName} ${lead.lastName} (${payload.reference})`
      : `Nouveau lead ${CHANNEL_LABELS[payload.channel]} · ${product} · ${lead.firstName} ${lead.lastName}`,
    intro: isPlanChoice
      ? "Le prospect a choisi une formule sur le comparateur."
      : "Un nouveau prospect vient de remplir le comparateur. Rappelez-le rapidement.",
    rows: buildRows(payload),
    firstName: lead.firstName,
    phone: lead.phone,
    replyTo: lead.email,
  }
}

function perAlert(payload: PerLeadPayload): AlertContent {
  const { lead, per } = payload
  const { simulation } = per
  return {
    subject: `Nouveau lead ${CHANNEL_LABELS[payload.channel]} · PER · ${lead.firstName} ${lead.lastName}`,
    intro: "Un prospect vient de faire une simulation PER et demande son étude retraite. Rappelez-le rapidement.",
    rows: [
      ["Référence", payload.reference],
      ["Source", CHANNEL_LABELS[payload.channel]],
      ["Nom", `${lead.firstName} ${lead.lastName}`],
      ["Téléphone", lead.phone],
      ["Email", lead.email],
      ...(lead.comment ? ([["Commentaire", lead.comment]] satisfies Row[]) : []),
      ["Produit", "Plan Épargne Retraite (PER)"],
      ...per.summary.map(({ label, value }): Row => [label, value]),
      ["Capital estimé", `${formatEuro(simulation.capital)} en ${simulation.years} ans`],
      ["Économie d’impôt 1re année", formatEuro(simulation.firstYearTaxSaving)],
      ...(simulation.yearlyPayment > 0
        ? ([["Économie d’impôt les années suivantes", `${formatEuro(simulation.yearlyTaxSaving)} / an`]] satisfies Row[])
        : []),
      ["Tranche marginale", formatRate(simulation.marginalRate)],
      ["Plafond de déduction estimé", `${formatEuro(simulation.ceiling)} / an`],
      ...attributionRows(payload.attribution),
    ],
    firstName: lead.firstName,
    phone: lead.phone,
    replyTo: lead.email,
  }
}

function loanAlert(payload: LoanLeadPayload): AlertContent {
  const { lead, loan } = payload
  const { estimate } = loan
  return {
    subject: `Nouveau lead ${CHANNEL_LABELS[payload.channel]} · Emprunteur · ${lead.firstName} ${lead.lastName}`,
    intro: "Un prospect vient d'estimer son assurance emprunteur et demande son devis. Rappelez-le rapidement.",
    rows: [
      ["Référence", payload.reference],
      ["Source", CHANNEL_LABELS[payload.channel]],
      ["Nom", `${lead.firstName} ${lead.lastName}`],
      ["Téléphone", lead.phone],
      ["Email", lead.email],
      ...(lead.comment ? ([["Commentaire", lead.comment]] satisfies Row[]) : []),
      ["Produit", "Assurance emprunteur"],
      ...loan.summary.map(({ label, value }): Row => [label, value]),
      ["Estimation affichée", `${formatMonthly(estimate.monthly)} / mois`],
      ["Coût total estimé", `${formatLoanEuro(estimate.totalCost)} sur ${estimate.years} ans`],
      ["Hypothèse tarifaire", loan.hypotheses.join(" ; ")],
      ...attributionRows(payload.attribution),
    ],
    firstName: lead.firstName,
    phone: lead.phone,
    replyTo: lead.email,
  }
}

function homeAlert(payload: HomeLeadPayload): AlertContent {
  const { lead, home } = payload
  const { estimate } = home
  return {
    subject: `Nouveau lead ${CHANNEL_LABELS[payload.channel]} · Habitation · ${lead.firstName} ${lead.lastName}`,
    intro: "Un prospect vient d'estimer son assurance habitation et demande son devis. Rappelez-le rapidement.",
    rows: [
      ["Référence", payload.reference],
      ["Source", CHANNEL_LABELS[payload.channel]],
      ["Nom", `${lead.firstName} ${lead.lastName}`],
      ["Téléphone", lead.phone],
      ["Email", lead.email],
      ...(lead.comment ? ([["Commentaire", lead.comment]] satisfies Row[]) : []),
      ["Produit", "Assurance habitation"],
      ...home.summary.map(({ label, value }): Row => [label, value]),
      ["Estimation affichée", `${formatHomeMonthly(estimate.monthly)} / mois (${formatHomeEuro(estimate.yearly)} / an)`],
      ["Garanties", home.guarantees.join(", ")],
      ["Hypothèse tarifaire", home.hypotheses.join(" ; ")],
      ...attributionRows(payload.attribution),
    ],
    firstName: lead.firstName,
    phone: lead.phone,
    replyTo: lead.email,
  }
}

type AnyLeadPayload = CrmLeadPayload | PerLeadPayload | LoanLeadPayload | HomeLeadPayload

function alertContent(payload: AnyLeadPayload): AlertContent {
  switch (payload.funnelType) {
    case "per-simulator":
      return perAlert(payload)
    case "loan-insurance-estimator":
      return loanAlert(payload)
    case "home-insurance-estimator":
      return homeAlert(payload)
    default:
      return quoteAlert(payload)
  }
}

/** `notify`: the lead is in the CRM. `crm-fallback`: the CRM could not be reached — this email is the only copy. */
export type AlertMode = "notify" | "crm-fallback"

function buildMessage(content: AlertContent, reference: string, env: AlertEnv, mode: AlertMode) {
  const lead = { firstName: content.firstName, phone: content.phone }
  const isFallback = mode === "crm-fallback"
  const subject = oneLine(isFallback ? `[À SAISIR DANS LE CRM] ${content.subject}` : content.subject)
  const { rows } = content
  // In fallback the lead is not in the CRM yet, so a link to it would lead nowhere.
  const crmLink = !isFallback && env.CRM_LEAD_URL ? `${env.CRM_LEAD_URL}${encodeURIComponent(reference)}` : null
  const intro = isFallback
    ? "Le CRM était injoignable : ce lead n’y est PAS enregistré. Rappelez le prospect et saisissez-le dans le CRM (les données complètes sont en pièce jointe)."
    : content.intro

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

export type AlertResult = "sent" | "skipped" | "failed"

/** Emails the sales inbox about a lead. Never throws; says whether the email actually left. */
export async function deliverLeadAlert(
  payload: AnyLeadPayload,
  mode: AlertMode,
): Promise<AlertResult> {
  const content = alertContent(payload)
  const env = readAlertEnv()
  if (!env) {
    console.info("[lead-alert] SMTP/LEAD_ALERT_* not configured — email alert skipped.", { reference: payload.reference })
    return "skipped"
  }
  try {
    const { subject, text, html } = buildMessage(content, payload.reference, env, mode)
    await getTransporter(env).sendMail({
      from: env.LEAD_ALERT_FROM,
      to: env.LEAD_ALERT_TO,
      replyTo: content.replyTo,
      subject,
      text,
      html,
      // Full record so nothing is lost when the CRM was down and the lead must be entered by hand.
      attachments:
        mode === "crm-fallback"
          ? [{ filename: `lead-${payload.reference}.json`, content: JSON.stringify(payload, null, 2), contentType: "application/json" }]
          : undefined,
    })
    return "sent"
  } catch (error) {
    console.error("[lead-alert] email failed:", error instanceof Error ? error.message : error, { reference: payload.reference })
    return "failed"
  }
}

/** Notification for a lead already stored in the CRM (fire-and-forget). */
export async function sendLeadAlert(payload: AnyLeadPayload): Promise<void> {
  await deliverLeadAlert(payload, "notify")
}
