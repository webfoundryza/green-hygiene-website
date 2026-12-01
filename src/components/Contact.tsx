import { useRef, useState } from "react"
import { Check, Clock, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { company, mapEmbedSrc, mapLinkHref, whatsappHref } from "@/data/site"
import { SERVICE_OPTIONS, validateServiceRequest, type Field, type FieldErrors } from "@/lib/serviceRequest"
import { submitServiceRequest } from "@/lib/submitServiceRequest"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"
import { LeafScatter, SectionEyebrow } from "@/components/nature"

type Status = "idle" | "submitting" | "success" | "error"

const details = [
  { icon: Phone, label: "Call us", value: company.phone, href: company.phoneHref },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: "Visit", value: company.address },
  { icon: Clock, label: "Hours", value: company.hours },
]

const fieldOrder: Field[] = ["name", "company", "email", "phone", "services", "message"]

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null
  return (
    <p id={id} className="text-sm font-medium text-destructive">
      {msg}
    </p>
  )
}

export function Contact() {
  const { selected, toggle, clear } = useServiceSelection()
  const [status, setStatus] = useState<Status>("idle")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState("")
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  function focusFirstError(errs: FieldErrors) {
    const first = fieldOrder.find((f) => errs[f])
    if (!first) return
    const el = formRef.current?.querySelector<HTMLElement>(
      first === "services" ? "[data-service-chip]" : `[name="${first}"]`
    )
    el?.focus()
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const payload = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
      services: selected,
      "bot-field": String(fd.get("bot-field") ?? ""),
    }

    const check = validateServiceRequest(payload)
    if (!check.ok) {
      setErrors(check.errors)
      setFormError("Please check the highlighted fields.")
      setStatus("idle")
      focusFirstError(check.errors)
      return
    }

    setErrors({})
    setFormError("")
    setStatus("submitting")
    const res = await submitServiceRequest(payload)
    if (res.ok) {
      setStatus("success")
      clear()
      requestAnimationFrame(() => successRef.current?.focus())
      return
    }
    setStatus("error")
    setFormError(res.message)
    if (res.errors) {
      setErrors(res.errors)
      focusFirstError(res.errors)
    }
  }

  const describedBy = (f: Field, extra?: string) =>
    [errors[f] ? `${f}-error` : "", extra ?? ""].filter(Boolean).join(" ") || undefined

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-24 pb-36 pt-16 sm:pb-44 sm:pt-24">
      <LeafScatter className="right-2 top-4 w-24 sm:right-10" opacity={0.45} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
          <div className="h-2.5 w-full brand-swoosh" aria-hidden />
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] [&>*]:min-w-0">
            {/* details + map */}
            <div className="flex flex-col bg-secondary/40 p-6 sm:p-10">
              <SectionEyebrow>Let&apos;s grow together</SectionEyebrow>
              <h1 id="contact-heading" className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Request a service
              </h1>
              <p className="mt-3 text-muted-foreground">
                Tell us about your premises and we'll put together a tailored, cost-conscious quote — no obligation.
              </p>

              <ul className="mt-8 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-ink">
                      <d.icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{d.label}</div>
                      {d.href ? (
                        <a href={d.href} className="font-medium text-foreground underline-offset-4 hover:text-brand-green-ink hover:underline">
                          {d.value}
                        </a>
                      ) : (
                        <div className="font-medium text-foreground">{d.value}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:border-brand-green-ink hover:text-brand-green-ink"
              >
                Message us on WhatsApp
                <ExternalLink className="size-3.5" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted">
                <iframe
                  title={`Map showing ${company.name}: ${company.mapQuery}`}
                  src={mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block aspect-[4/3] w-full sm:aspect-[16/10]"
                />
              </div>
              <a
                href={mapLinkHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand-green-ink underline-offset-4 hover:underline"
              >
                Get directions in Google Maps
                <ExternalLink className="size-3.5" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            {/* form */}
            <div className="p-6 sm:p-10">
              {status === "success" ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  className="flex h-full min-h-72 flex-col items-center justify-center text-center outline-none"
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/15 text-brand-green-ink">
                    <Check className="size-7" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">Thanks — your request has been sent.</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    A member of the Green Hygiene team will be in touch during business hours ({company.hours}).
                  </p>
                  <Button variant="outline" className="mt-6 rounded-full" onClick={() => setStatus("idle")}>
                    Send another request
                  </Button>
                </div>
              ) : (
                <form ref={formRef} noValidate className="space-y-5" onSubmit={handleSubmit} aria-describedby="form-note">
                  {/* honeypot — visually hidden, skipped by keyboard and screen readers */}
                  <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
                    <label>
                      Leave this empty
                      <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  <fieldset>
                    <legend className="text-sm font-medium text-foreground">Services you're interested in</legend>
                    <p id="services-hint" className="mt-1 text-sm text-muted-foreground">
                      Optional. Choose any that apply.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2" aria-describedby={describedBy("services", "services-hint")}>
                      {SERVICE_OPTIONS.map((s) => {
                        const on = selected.includes(s)
                        return (
                          <button
                            key={s}
                            type="button"
                            data-service-chip
                            onClick={() => toggle(s)}
                            aria-pressed={on}
                            className={cn(
                              "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors",
                              on
                                ? "border-brand-green-ink bg-brand-green-ink text-white"
                                : "border-border text-foreground hover:border-brand-green-ink"
                            )}
                          >
                            {on && <Check className="size-3.5" aria-hidden />}
                            {s}
                          </button>
                        )
                      })}
                    </div>
                    <FieldError id="services-error" msg={errors.services} />
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Name <span aria-hidden className="text-destructive">*</span>
                      </Label>
                      <Input className="h-11" id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
                      <FieldError id="name-error" msg={errors.name} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input className="h-11" id="company" name="company" autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={describedBy("company")} />
                      <FieldError id="company-error" msg={errors.company} />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span aria-hidden className="text-destructive">*</span>
                      </Label>
                      <Input className="h-11" id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.co.za" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
                      <FieldError id="email-error" msg={errors.email} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input className="h-11" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="021 000 0000" aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} />
                      <FieldError id="phone-error" msg={errors.phone} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">
                      How can we help? <span aria-hidden className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Your premises, number of washrooms, how often you'd like servicing…"
                      aria-invalid={!!errors.message}
                      aria-describedby={describedBy("message")}
                    />
                    <FieldError id="message-error" msg={errors.message} />
                  </div>

                  <div aria-live="assertive">
                    {formError && (
                      <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                        {formError}
                        {status === "error" && (
                          <>
                            {" "}
                            Please try again, or email us at{" "}
                            <a href={`mailto:${company.email}`} className="font-semibold underline">
                              {company.email}
                            </a>{" "}
                            or call {company.phone}.
                          </>
                        )}
                      </p>
                    )}
                  </div>

                  <Button type="submit" size="lg" disabled={status === "submitting"} className="h-12 w-full rounded-full text-base">
                    {status === "submitting" ? (
                      <>
                        Sending…
                        <Loader2 className="size-4 animate-spin" aria-hidden />
                      </>
                    ) : (
                      <>
                        Send my request
                        <Send className="size-4" aria-hidden />
                      </>
                    )}
                  </Button>
                  <p id="form-note" className="text-xs text-muted-foreground">
                    <span aria-hidden className="text-destructive">*</span> Required. We only use your details to reply to this request.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
