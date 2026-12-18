import "server-only"

import nodemailer, { type Transporter } from "nodemailer"
import { z } from "zod"

/** SMTP account used for every email the site sends (sales alerts, quotes to visitors). */
const smtpEnvSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().min(1),
  SMTP_PASS: z.string().min(1),
  /** Sender shown to recipients, e.g. "Safe Courtage <devis@safecourtage.fr>". */
  LEAD_ALERT_FROM: z.string().min(3),
})

export type SmtpEnv = z.infer<typeof smtpEnvSchema>

export function readSmtpEnv(): SmtpEnv | null {
  const parsed = smtpEnvSchema.safeParse({
    SMTP_HOST: process.env.SMTP_HOST || undefined,
    SMTP_PORT: process.env.SMTP_PORT || undefined,
    SMTP_USER: process.env.SMTP_USER || undefined,
    SMTP_PASS: process.env.SMTP_PASS || undefined,
    LEAD_ALERT_FROM: process.env.LEAD_ALERT_FROM || undefined,
  })
  return parsed.success ? parsed.data : null
}

let transporter: Transporter | null = null

export function getTransporter(env: SmtpEnv): Transporter {
  transporter ??= nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  })
  return transporter
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)
}

/** Strips CR/LF so visitor input can never inject extra mail headers through the subject. */
export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}
