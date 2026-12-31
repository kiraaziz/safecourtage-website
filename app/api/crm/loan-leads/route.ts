import { after, NextResponse } from "next/server"
import { z } from "zod"
import { loanLeadSubmissionSchema } from "@/lib/emprunteur/schema"
import type { LeadApiResponse } from "@/lib/quote/schema"
import { forwardLeadToCrm, makeReference } from "@/server/crm/leads"
import { buildLoanLeadPayload } from "@/server/crm/loan-leads"
import { deliverLeadAlert, sendLeadAlert } from "@/server/notifications/lead-alert"
import { checkLead } from "@/server/security/lead-guard"
import { readJsonBody } from "@/server/security/read-json"
import { requestInfo } from "@/server/security/request-info"

const MAX_BODY_BYTES = 8_000

/** Borrower-insurance estimator lead: answers + first name and phone. The estimate is recomputed here, then sent to the CRM. */
export async function POST(request: Request): Promise<NextResponse<LeadApiResponse>> {
  const body = await readJsonBody(request, MAX_BODY_BYTES)
  if (!body.ok && body.reason === "too-large") {
    return NextResponse.json({ status: "error", message: "Requête trop volumineuse." }, { status: 413 })
  }
  if (!body.ok) {
    return NextResponse.json({ status: "error", message: "Requête invalide." }, { status: 400 })
  }

  const parsed = loanLeadSubmissionSchema.safeParse(body.value)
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

  const client = requestInfo(request.headers)
  const guard = checkLead(client, parsed.data.journey, false)
  if (!guard.allowed) {
    console.warn("[crm] Borrower lead rate limit reached", { ip: client.ip })
    return NextResponse.json(
      { status: "error", message: "Trop de demandes envoyées. Merci de réessayer plus tard ou de nous appeler." },
      { status: 429 },
    )
  }

  const reference = makeReference()
  const payload = buildLoanLeadPayload(parsed.data, reference, { ...client, riskSignals: guard.riskSignals })
  const result = await forwardLeadToCrm(payload)
  if (result.status === "failed") {
    console.error("[crm] Borrower lead forwarding failed:", result.reason, { reference })
    // Safety net: if the CRM is down, the sales inbox gets the full lead so it is never lost.
    if ((await deliverLeadAlert(payload, "crm-fallback")) === "sent") {
      console.warn("[crm] Borrower lead delivered by email fallback — enter it in the CRM by hand.", { reference })
      return NextResponse.json({ status: "success", reference }, { status: 201 })
    }
    return NextResponse.json(
      { status: "error", message: "Le service est momentanément indisponible. Merci de réessayer ou de nous appeler." },
      { status: 502 },
    )
  }

  after(() => sendLeadAlert(payload))
  return NextResponse.json({ status: "success", reference: result.reference }, { status: 201 })
}
