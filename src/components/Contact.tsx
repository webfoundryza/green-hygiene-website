import { useState } from "react"
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { company } from "@/data/site"

// Web3Forms access key — get a free one in ~30s by entering the
// company email at https://web3forms.com (no password account needed),
// then add it to .env.local as VITE_WEB3FORMS_KEY=your-key
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

type Status = "idle" | "submitting" | "success" | "error"

const details = [
  { icon: Phone, label: "Call us", value: company.phone, href: company.phoneHref },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: "Visit", value: company.address },
  { icon: Clock, label: "Hours", value: company.hours },
]

export function Contact() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // honeypot — bots fill hidden fields; humans don't
    if (data.get("botcheck")) return

    if (!WEB3FORMS_KEY) {
      // Not configured yet — fail loudly rather than pretend it sent.
      setStatus("error")
      return
    }

    data.append("access_key", WEB3FORMS_KEY)
    data.append("subject", "New enquiry from greenhygiene.co.za")
    data.append("from_name", "Green Hygiene website")

    setStatus("submitting")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      })
      const json = await res.json()
      setStatus(json.success ? "success" : "error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
          <div className="h-2.5 w-full brand-swoosh" />
          <div className="grid gap-0 lg:grid-cols-2">
            {/* details */}
            <div className="bg-secondary/40 p-8 sm:p-12">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                Let's talk hygiene
              </h2>
              <p className="mt-3 text-muted-foreground">
                Tell us about your premises and we'll put together a tailored,
                cost-conscious quote — no obligation.
              </p>

              <div className="mt-8 space-y-5">
                {details.map((d) => (
                  <div key={d.label} className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-deep">
                      <d.icon className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {d.label}
                      </div>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="font-medium text-foreground hover:text-brand-green-deep"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <div className="font-medium text-foreground">
                          {d.value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* form */}
            <div className="p-8 sm:p-12">
              {status === "success" ? (
                <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
                  <div className="flex size-14 items-center justify-center rounded-full bg-brand-green/12 text-brand-green-deep">
                    <Send className="size-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">
                    Thanks — message received!
                  </h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    A member of the Green Hygiene team will be in touch during
                    business hours.
                  </p>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
                  {/* honeypot — hidden from humans */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" required placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        name="company"
                        placeholder="Your business"
                      />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.co.za"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="021 000 0000"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your washroom hygiene needs…"
                    />
                  </div>

                  {status === "error" && (
                    <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      Sorry — something went wrong sending your message. Please
                      email us directly at{" "}
                      <a
                        href={`mailto:${company.email}`}
                        className="font-semibold underline"
                      >
                        {company.email}
                      </a>
                      .
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting"}
                    className="h-11 w-full rounded-full text-base"
                  >
                    {status === "submitting" ? (
                      <>
                        Sending…
                        <Loader2 className="size-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        Request my quote
                        <Send className="size-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
