// Shared validation for the "Request a service" form. Imported by the React
// form (instant feedback) AND by the Netlify Function at
// netlify/functions/service-request.mts (the server-side check that actually
// gates delivery). Keep this file free of browser/DOM APIs.
import siteJson from "../../content/site.json"

/** Services a visitor may request — the list editable in the CMS. */
export const SERVICE_OPTIONS: string[] = siteJson.services.map((s) => s.title)

export type ServiceRequest = {
  name: string
  company: string
  email: string
  phone: string
  services: string[]
  message: string
}

export type Field = keyof ServiceRequest
export type FieldErrors = Partial<Record<Field, string>>

export type ValidationResult =
  | { ok: true; data: ServiceRequest; isBot: boolean }
  | { ok: false; errors: FieldErrors }

export const LIMITS = {
  name: 100,
  company: 120,
  email: 254,
  phone: 30,
  message: 2000,
  messageMin: 10,
} as const

// Pragmatic email check: something@something.tld, no spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Digits plus common separators; 7–15 digits once separators are stripped.
const PHONE_RE = /^\+?[\d\s()-]+$/

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : ""
}

export function validateServiceRequest(input: unknown): ValidationResult {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>
  const errors: FieldErrors = {}

  const name = str(raw.name)
  const company = str(raw.company)
  const email = str(raw.email)
  const phone = str(raw.phone)
  const message = str(raw.message)
  const servicesRaw = Array.isArray(raw.services) ? raw.services : []
  const services = [...new Set(servicesRaw.map(str).filter(Boolean))]

  if (!name) errors.name = "Please enter your name."
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`

  if (company.length > LIMITS.company) errors.company = `Please keep this under ${LIMITS.company} characters.`

  if (!email) errors.email = "Please enter your email address."
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address, e.g. you@company.co.za."

  if (phone) {
    const digits = phone.replace(/\D/g, "")
    if (phone.length > LIMITS.phone || !PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15)
      errors.phone = "Please enter a valid phone number, e.g. 021 555 4063."
  }

  if (services.some((s) => !SERVICE_OPTIONS.includes(s)))
    errors.services = "Please choose services from the list."

  if (!message) errors.message = "Please tell us a little about what you need."
  else if (message.length < LIMITS.messageMin)
    errors.message = `Please add a bit more detail (at least ${LIMITS.messageMin} characters).`
  else if (message.length > LIMITS.message)
    errors.message = `Please keep your message under ${LIMITS.message} characters.`

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  // Honeypot: real visitors never see or fill this field.
  const isBot = str(raw["bot-field"]).length > 0

  return { ok: true, isBot, data: { name, company, email, phone, services, message } }
}
