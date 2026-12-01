// Netlify Function: POST /api/service-request
//
// 1. Re-validates the "Request a service" payload server-side with the same
//    rules the browser uses (src/lib/serviceRequest.ts).
// 2. Forwards valid requests to Netlify Forms (form name "service-request",
//    declared as a hidden static form in index.html so Netlify detects it).
//    Netlify then emails the submission to whichever inbox is configured in
//    Site settings → Forms → Form notifications.
// 3. Only answers { ok: true } after Netlify Forms has accepted the
//    submission, so the site never shows a false "sent" state.
import { validateServiceRequest } from "../../src/lib/serviceRequest.ts"

const MAX_BODY_BYTES = 16 * 1024
const FORM_NAME = "service-request"

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  })
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
      status: 405,
      headers: { Allow: "POST", "Content-Type": "application/json; charset=utf-8" },
    })
  }

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, error: "unsupported_media_type" }, 415)
  }

  const text = await req.text()
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "payload_too_large" }, 413)
  }

  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400)
  }

  const result = validateServiceRequest(body)
  if (!result.ok) return json({ ok: false, errors: result.errors }, 400)

  // Honeypot tripped: pretend success, deliver nothing.
  if (result.isBot) return json({ ok: true })

  const { data } = result
  const form = new URLSearchParams({
    "form-name": FORM_NAME,
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone,
    services: data.services.join(", ") || "Not specified",
    message: data.message,
  })

  try {
    const origin = new URL(req.url).origin
    const res = await fetch(`${origin}/`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      redirect: "manual",
    })
    // Netlify Forms answers 200 (or a 3xx to a success page) when accepted.
    if (res.status >= 400 || res.status === 0) {
      console.error(`service-request: Netlify Forms rejected submission (${res.status})`)
      return json({ ok: false, error: "delivery_failed" }, 502)
    }
  } catch (err) {
    console.error("service-request: could not reach Netlify Forms", err)
    return json({ ok: false, error: "delivery_failed" }, 502)
  }

  return json({ ok: true })
}

export const config = { path: "/api/service-request" }
