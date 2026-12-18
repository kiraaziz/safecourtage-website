import { after, NextResponse } from "next/server"
import { z } from "zod"
import { type LeadApiResponse, leadSubmissionSchema } from "@/lib/quote/schema"
import { buildCrmPayload, forwardLeadToCrm, makeReference } from "@/server/crm/leads"
import { deliverLeadAlert, sendLeadAlert } from "@/server/notifications/lead-alert"
import { sendQuoteEmail } from "@/server/notifications/quote-email"
import { checkLead } from "@/server/security/lead-guard"
import { readJsonBody } from "@/server/security/read-json"
import { requestInfo } from "@/server/security/request-info"

const MAX_BODY_BYTES = 16_000

export async function POST(request: Request): Promise<NextResponse<LeadApiResponse>> {
  const body = await readJsonBody(request, MAX_BODY_BYTES)
  if (!body.ok && body.reason === "too-large") {
    return NextResponse.json({ status: "error", message: "Requête trop volumineuse." }, { status: 413 })
  }
  if (!body.ok) {
    return NextResponse.json({ status: "error", message: "Requête invalide." }, { status: 400 })
  }

  const parsed = leadSubmissionSchema.safeParse(body.value)
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: "error",
        message: "Certaines informations sont invalides.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    )
  }

  // Honeypot filled → pretend success, drop silently.
  if (parsed.data.website) {
    return NextResponse.json({ status: "success", reference: "SC-OK" })
  }

  // Flood protection: refuse obvious bursts, flag the rest for the CRM.
  const client = requestInfo(request.headers)
  const guard = checkLead(client, parsed.data.journey, parsed.data.reference !== undefined)
  if (!guard.allowed) {
    console.warn("[crm] lead rate limit reached", { ip: client.ip })
    return NextResponse.json(
      { status: "error", message: "Trop de demandes envoyées. Merci de réessayer plus tard ou de nous appeler." },
      { status: 429 },
    )
  }

  const reference = parsed.data.reference ?? makeReference()
  const payload = buildCrmPayload(parsed.data, reference, { ...client, riskSignals: guard.riskSignals })
  // Quote by email: sent once the lead is safe, before answering, so the visitor is told whether it left.
  const emailQuote = async () =>
    payload.followUp?.channel === "email" ? (await sendQuoteEmail(payload)) === "sent" : undefined
  const result = await forwardLeadToCrm(payload)
  if (result.status === "failed") {
    console.error("[crm] lead forwarding failed:", result.reason, { reference })
    // Safety net: if the CRM is down, the sales inbox gets the full lead so it is never lost.
    const fallback = await deliverLeadAlert(payload, "crm-fallback")
    if (fallback === "sent") {
      console.warn("[crm] lead delivered by email fallback — enter it in the CRM by hand.", { reference })
      return NextResponse.json({ status: "success", reference, emailSent: await emailQuote() }, { status: parsed.data.reference ? 200 : 201 })
    }
    return NextResponse.json(
      { status: "error", message: "Le service est momentanément indisponible. Merci de réessayer ou de nous appeler." },
      { status: 502 },
    )
  }

  // Lead is safely in the CRM: email the sales inbox after the response, so the visitor never waits on SMTP.
  after(() => sendLeadAlert(payload))

  return NextResponse.json(
    { status: "success", reference: result.reference, emailSent: await emailQuote() },
    { status: parsed.data.reference ? 200 : 201 },
  )
}
