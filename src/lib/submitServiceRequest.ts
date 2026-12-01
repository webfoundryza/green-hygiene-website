import type { FieldErrors, ServiceRequest } from "@/lib/serviceRequest"

export type SubmitResult =
  | { ok: true }
  | { ok: false; errors?: FieldErrors; message: string }

/**
 * POSTs to the Netlify Function, which re-validates server-side and forwards
 * valid requests to Netlify Forms. Resolves ok only on a 2xx JSON `{ ok: true }`.
 */
export async function submitServiceRequest(
  data: ServiceRequest & { "bot-field"?: string }
): Promise<SubmitResult> {
  const fail = "Sorry — we couldn't send your request."
  try {
    const res = await fetch("/api/service-request", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    })
    const json = (await res.json().catch(() => null)) as
      | { ok?: boolean; errors?: FieldErrors; error?: string }
      | null
    if (res.ok && json?.ok === true) return { ok: true }
    if (res.status === 400 && json?.errors) {
      return { ok: false, errors: json.errors, message: "Please check the highlighted fields." }
    }
    return { ok: false, message: fail }
  } catch {
    return { ok: false, message: fail }
  }
}
