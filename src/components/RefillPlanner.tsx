import { useId, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Info, Minus, Plus, Trash2 } from "lucide-react"
import { activeRefillCategories, frequencies, refillProducts } from "@/data/products"
import { deliveryServiceTitle, refillPlanner } from "@/data/site"
import { exVat, formatZar } from "@/lib/format"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

type Row = { id: string; qty: number }

const byId = new Map(refillProducts.map((p) => [p.id, p]))
const DEFAULT_ROWS: Row[] = [
  { id: "ref-soap-1100-ab", qty: 4 },
].filter((r) => byId.has(r.id))

/**
 * Refill planner (dark surface). Gives a rough monthly spend ESTIMATE from
 * catalogue prices with VAT backed out and no delivery — clearly labelled.
 * The delivery-frequency buttons are ILLUSTRATIVE ONLY: there is no live
 * subscription / automatic delivery behind them.
 */
export function RefillPlanner({ className, headingLevel = "h3" }: { className?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel
  const uid = useId()
  const { add: addService } = useServiceSelection()
  const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS)
  const [pick, setPick] = useState(refillProducts[0]?.id ?? "")
  const [freq, setFreq] = useState("monthly")

  const frequency = frequencies.find((f) => f.id === freq) ?? frequencies[0]
  const monthlyExVat = useMemo(
    () => rows.reduce((sum, r) => sum + exVat(byId.get(r.id)?.price ?? 0) * r.qty, 0),
    [rows]
  )
  const unitsPerMonth = rows.reduce((n, r) => n + r.qty, 0)
  const unitsPerDelivery = Math.max(unitsPerMonth ? 1 : 0, Math.round(unitsPerMonth / frequency.perMonth))

  function addRow() {
    if (!pick) return
    setRows((prev) => (prev.some((r) => r.id === pick) ? prev : [...prev, { id: pick, qty: 1 }]))
  }
  function setQty(id: string, qty: number) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, qty: Math.max(1, Math.min(999, qty)) } : r)))
  }

  return (
    <div className={cn("rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-white sm:p-7", className)}>
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-lime">{refillPlanner.eyebrow}</p>
      <Heading className="mt-2 text-2xl font-semibold tracking-tight">{refillPlanner.title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-forest-muted">{refillPlanner.intro}</p>

      {/* add a refill */}
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${uid}-pick`} className="sr-only">
          Choose a refill to add
        </label>
        <select
          id={`${uid}-pick`}
          value={pick}
          onChange={(e) => setPick(e.target.value)}
          className="h-11 w-full min-w-0 flex-1 truncate rounded-xl border border-white/20 bg-forest px-3 text-sm text-white"
        >
          {activeRefillCategories.map((c) => (
            <optgroup key={c.id} label={c.label}>
              {refillProducts
                .filter((p) => p.category === c.id)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatZar(exVat(p.price))} excl. VAT
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <button
          type="button"
          onClick={addRow}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-brand-lime px-4 text-sm font-semibold text-forest transition-colors hover:bg-[#a3d65a]"
        >
          <Plus className="size-4" aria-hidden />
          Add refill
        </button>
      </div>

      {/* rows */}
      <ul className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10" aria-label="Refills in your estimate">
        {rows.length === 0 && <li className="px-4 py-4 text-sm text-forest-muted">No refills added yet.</li>}
        {rows.map((r) => {
          const p = byId.get(r.id)
          if (!p) return null
          return (
            <li key={r.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1 basis-48">
                <p className="text-sm font-medium leading-snug">{p.name}</p>
                <p className="text-xs text-forest-muted">{formatZar(exVat(p.price))} each, excl. VAT</p>
              </div>
              <div className="flex items-center gap-1" role="group" aria-label={`Units per month of ${p.name}`}>
                <button
                  type="button"
                  onClick={() => setQty(r.id, r.qty - 1)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                  aria-label={`One fewer ${p.name}`}
                >
                  <Minus className="size-3.5" />
                </button>
                <label className="sr-only" htmlFor={`${uid}-${r.id}`}>
                  Units per month
                </label>
                <input
                  id={`${uid}-${r.id}`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={999}
                  value={r.qty}
                  onChange={(e) => setQty(r.id, Number(e.target.value) || 1)}
                  className="h-9 w-14 rounded-lg border border-white/20 bg-transparent text-center text-sm tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => setQty(r.id, r.qty + 1)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                  aria-label={`One more ${p.name}`}
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                className="inline-flex size-9 items-center justify-center rounded-full text-forest-muted hover:bg-white/10 hover:text-white"
                aria-label={`Remove ${p.name} from estimate`}
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          )
        })}
      </ul>

      {/* illustrative schedule */}
      <fieldset className="mt-5">
        <legend className="flex items-center gap-2 text-sm font-medium">
          {refillPlanner.scheduleLabel}
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-lime/40 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-lime">
            Illustrative
          </span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {frequencies.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFreq(f.id)}
              aria-pressed={freq === f.id}
              className={cn(
                "min-h-10 rounded-full border px-3.5 text-sm font-medium transition-colors",
                freq === f.id ? "border-brand-lime bg-brand-lime text-forest" : "border-white/25 text-white hover:border-brand-lime"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="mt-2 flex gap-1.5 text-xs leading-relaxed text-forest-muted">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {refillPlanner.scheduleNote}
        </p>
      </fieldset>

      {/* result */}
      <div className="mt-5 rounded-2xl bg-forest p-4 ring-1 ring-white/10" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-wider text-forest-muted">Estimated monthly spend</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums text-brand-lime">
          ≈ {formatZar(monthlyExVat)}
          <span className="ml-1.5 text-sm font-medium text-forest-muted">/ month excl. VAT &amp; delivery</span>
        </p>
        <p className="mt-1 text-sm text-forest-muted">
          {unitsPerMonth} {unitsPerMonth === 1 ? "unit" : "units"} a month. Delivered {frequency.label.toLowerCase()}, that
          would be about {unitsPerDelivery} {unitsPerDelivery === 1 ? "unit" : "units"} per delivery.
        </p>
        <p className="mt-3 text-xs font-medium text-white">{refillPlanner.disclaimer}</p>
      </div>

      <Link
        to="/contact"
        onClick={() => deliveryServiceTitle && addService(deliveryServiceTitle)}
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-brand-lime hover:text-brand-lime"
      >
        {refillPlanner.cta}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  )
}
