import { after, NextResponse } from "next/server"
import { z } from "zod"
import { type LeadApiResponse, leadSubmissionSchema } from "@/lib/quote/schema"
import { buildCrmPayload, forwardLeadToCrm, makeReference } from "@/server/crm/leads"
import { deliverLeadAlert, sendLeadAlert } from "@/server/notifications/lead-alert"

const MAX_BODY_BYTES = 16_000

export async function POST(request: Request): Promise<NextResponse<LeadApiResponse>> {
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ status: "error", message: "Requête trop volumineuse." }, { status: 413 })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ status: "error", message: "Requête invalide." }, { status: 400 })
  }

  const parsed = leadSubmissionSchema.safeParse(body)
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

  const reference = parsed.data.reference ?? makeReference()
  const payload = buildCrmPayload(parsed.data, reference)
  const result = await forwardLeadToCrm(payload)
  if (result.status === "failed") {
    console.error("[crm] lead forwarding failed:", result.reason, { reference })
    // Safety net: if the CRM is down, the sales inbox gets the full lead so it is never lost.
    const fallback = await deliverLeadAlert(payload, "crm-fallback")
    if (fallback === "sent") {
      console.warn("[crm] lead delivered by email fallback — enter it in the CRM by hand.", { reference })
      return NextResponse.json({ status: "success", reference }, { status: parsed.data.reference ? 200 : 201 })
    }
    return NextResponse.json(
      { status: "error", message: "Le service est momentanément indisponible. Merci de réessayer ou de nous appeler." },
      { status: 502 },
    )
  }

  // Lead is safely in the CRM: email the sales inbox after the response, so the visitor never waits on SMTP.
  after(() => sendLeadAlert(payload))

  return NextResponse.json(
    { status: "success", reference: result.reference },
    { status: parsed.data.reference ? 200 : 201 },
  )
}
