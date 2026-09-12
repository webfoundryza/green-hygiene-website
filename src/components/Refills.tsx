import { useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Check,
  CalendarClock,
  PackageCheck,
  Repeat,
  Truck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  activeRefillCategories,
  frequencies,
  refillProducts,
  SUBSCRIBE_DISCOUNT,
  type Category,
} from "@/data/products"
import { formatZar } from "@/lib/cart"

// Product photo thumbnail with a category-icon fallback if the image is
// missing or fails to load.
function RefillThumb({ src, cat }: { src?: string; cat: Category }) {
  const [err, setErr] = useState(false)
  if (!src || err) {
    return (
      <span
        className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${accentBg[cat.accent]} ${accentText[cat.accent]}`}
      >
        <cat.icon className="size-5" />
      </span>
    )
  }
  return (
    <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white">
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setErr(true)}
        className="size-full object-contain p-1"
      />
    </span>
  )
}

const steps = [
  {
    icon: PackageCheck,
    title: "Pick your refills",
    body: "Choose the dispenser refills, paper and consumables your site gets through.",
  },
  {
    icon: CalendarClock,
    title: "Set a frequency",
    body: "Weekly, fortnightly, monthly or quarterly — match it to how fast you run out.",
  },
  {
    icon: Truck,
    title: "We deliver & bill",
    body: "Refills arrive on schedule from our Cape Town warehouse. Pause or change anytime.",
  },
]

const accentText: Record<string, string> = {
  green:     "text-brand-green-deep",
  blue:      "text-brand-blue",
  raspberry: "text-brand-raspberry",
  lime:      "text-brand-green-deep",
}

const accentBg: Record<string, string> = {
  green:     "bg-brand-green/10",
  blue:      "bg-blue-50",
  raspberry: "bg-rose-50",
  lime:      "bg-lime-50",
}

export function Refills() {
  const [freqId, setFreqId] = useState("fortnightly")
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [activeCat, setActiveCat] = useState(activeRefillCategories[0]?.id ?? "")

  const freq = frequencies.find((f) => f.id === freqId)!
  const chosen = refillProducts.filter((p) => picked.has(p.id))
  const visibleProducts = refillProducts.filter((p) => p.category === activeCat)

  const subPrice = (price: number) => Math.round(price * (1 - SUBSCRIBE_DISCOUNT))

  const oneOff      = chosen.reduce((n, p) => n + p.price, 0)
  const perDelivery = chosen.reduce((n, p) => n + subPrice(p.price), 0)
  const savings     = oneOff - perDelivery
  const perMonth    = Math.round(perDelivery * freq.perMonth)

  const toggle = (id: string) =>
    setPicked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* intro */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-1.5 text-sm font-medium text-brand-green-deep">
            <Repeat className="size-4" />
            Refills on autopilot
          </span>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Never run out of the essentials
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Put your dispenser refills, paper towel and washroom consumables on a
            recurring schedule. Build your plan below — and{" "}
            <span className="font-semibold text-brand-green-deep">
              save {Math.round(SUBSCRIBE_DISCOUNT * 100)}%
            </span>{" "}
            on every delivery versus one-off ordering.
          </p>
        </div>

        {/* how it works */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-deep">
                  <s.icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        {/* builder */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* left: frequency + category tabs + refill list */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              1. How often should we deliver?
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {frequencies.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFreqId(f.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    f.id === freqId
                      ? "border-brand-green bg-brand-green/10 text-brand-green-deep"
                      : "border-border text-muted-foreground hover:border-brand-green/40"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <h2 className="mt-10 text-xl font-semibold text-foreground">
              2. Add the refills you need
            </h2>

            {/* category tabs */}
            <div className="mt-4 flex flex-wrap gap-2 border-b border-border pb-4">
              {activeRefillCategories.map((cat) => {
                const pickedInCat = refillProducts.filter(
                  (p) => p.category === cat.id && picked.has(p.id)
                ).length
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCat(cat.id)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                      cat.id === activeCat
                        ? "border-brand-green bg-brand-green/10 text-brand-green-deep"
                        : "border-border text-muted-foreground hover:border-brand-green/40"
                    }`}
                  >
                    <cat.icon className="size-3.5" />
                    {cat.label}
                    {pickedInCat > 0 && (
                      <span className="flex size-4.5 items-center justify-center rounded-full bg-brand-green text-[10px] font-bold text-white">
                        {pickedInCat}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* product list for active category */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {visibleProducts.map((p) => {
                const cat = activeRefillCategories.find((c) => c.id === p.category)!
                const on = picked.has(p.id)
                return (
                  <button
                    key={p.id}
                    onClick={() => toggle(p.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                      on
                        ? "border-brand-green bg-brand-green/5 ring-1 ring-brand-green/40"
                        : "border-border hover:border-brand-green/40"
                    }`}
                  >
                    <RefillThumb src={p.image} cat={cat} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-foreground">
                        {p.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {formatZar(subPrice(p.price))} / {p.unit}
                        <span className="ml-1 text-muted-foreground/70 line-through">
                          {formatZar(p.price)}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
                        on
                          ? "border-brand-green bg-brand-green text-white"
                          : "border-border text-transparent"
                      }`}
                    >
                      <Check className="size-4" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* right: plan summary */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="h-2 w-full brand-swoosh" />
              <div className="p-6">
                <h3 className="font-semibold text-foreground">
                  Your refill plan
                </h3>

                {chosen.length === 0 ? (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Select refills on the left to build your recurring plan.
                  </p>
                ) : (
                  <>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Delivered{" "}
                      <span className="font-medium text-foreground">
                        every {freq.every}
                      </span>
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-border pt-4">
                      {chosen.map((p) => (
                        <li
                          key={p.id}
                          className="flex justify-between gap-3 text-sm"
                        >
                          <span className="min-w-0 truncate text-muted-foreground">
                            {p.name}
                          </span>
                          <span className="shrink-0 font-medium text-foreground">
                            {formatZar(subPrice(p.price))}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Per delivery
                        </span>
                        <span className="font-semibold text-foreground">
                          {formatZar(perDelivery)}
                        </span>
                      </div>
                      <div className="flex justify-between text-brand-green-deep">
                        <span>You save (vs one-off)</span>
                        <span className="font-medium">
                          {formatZar(savings)}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>≈ per month</span>
                        <span>{formatZar(perMonth)}</span>
                      </div>
                    </div>
                  </>
                )}

                <Button
                  render={<Link to={{ pathname: "/", hash: "#contact" }} />}
                  nativeButton={false}
                  disabled={chosen.length === 0}
                  className="mt-5 h-11 w-full rounded-full text-base"
                >
                  Request this refill plan
                  <ArrowRight className="size-4" />
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  No payment today — we'll confirm your schedule and bill per
                  delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
