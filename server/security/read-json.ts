import "server-only"

export type JsonBody = { ok: true; value: unknown } | { ok: false; reason: "too-large" | "invalid" }

/**
 * Reads a JSON request body of at most `maxBytes`. A declared Content-Length over the limit
 * is refused before anything is read, and the body is read as a stream so an undeclared
 * oversized body is cut off instead of buffered whole.
 */
export async function readJsonBody(request: Request, maxBytes: number): Promise<JsonBody> {
  const declared = Number(request.headers.get("content-length"))
  if (Number.isFinite(declared) && declared > maxBytes) return { ok: false, reason: "too-large" }
  if (!request.body) return { ok: false, reason: "invalid" }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) {
      await reader.cancel()
      return { ok: false, reason: "too-large" }
    }
    chunks.push(value)
  }

  try {
    return { ok: true, value: JSON.parse(new TextDecoder().decode(Buffer.concat(chunks))) }
  } catch {
    return { ok: false, reason: "invalid" }
  }
}
