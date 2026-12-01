import { finishMeta, type ProductGroup } from "@/data/products"
import { cn } from "@/lib/utils"

/** Finish swatches for a dispenser model, grouped by plastic / steel body. */
export function FinishPicker({
  group,
  index,
  onSelect,
  size = "sm",
}: {
  group: ProductGroup
  index: number
  onSelect: (i: number) => void
  size?: "sm" | "lg"
}) {
  const variant = group.variants[index]
  if (group.variants.every((v) => v.finish === "standard")) return null
  const plastic = group.variants.filter((v) => finishMeta[v.finish].body === "plastic")
  const steel = group.variants.filter((v) => finishMeta[v.finish].body === "steel")
  const both = plastic.length > 0 && steel.length > 0
  const body = finishMeta[variant.finish].body

  const swatches = (list: typeof group.variants) => (
    <div className="flex flex-wrap gap-1.5">
      {list.map((v) => {
        const i = group.variants.indexOf(v)
        const meta = finishMeta[v.finish]
        const active = i === index
        return (
          <button
            key={v.id}
            type="button"
            onClick={() => onSelect(i)}
            title={meta.label}
            aria-label={`${meta.label} finish`}
            aria-pressed={active}
            className={cn(
              "rounded-full border-2 transition-all",
              size === "lg" ? "size-10" : "size-8",
              active ? "border-brand-green-ink ring-2 ring-brand-green-ink/30" : "border-border hover:border-brand-green/50"
            )}
            style={{ background: meta.swatch }}
          />
        )
      })}
    </div>
  )

  return (
    <div>
      <div className={cn("font-medium text-muted-foreground", size === "lg" ? "text-sm" : "text-xs")}>
        Finish: <span className="text-foreground">{finishMeta[variant.finish].label}</span>
        {both && (
          <span
            className={cn(
              "ml-1.5 inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
              body === "steel" ? "bg-slate-100 text-slate-600" : "bg-sky-50 text-sky-700"
            )}
          >
            {body === "steel" ? "Steel body" : "Plastic body"}
          </span>
        )}
      </div>
      {both ? (
        <div className="mt-2 space-y-1.5">
          {plastic.length > 0 && (
            <div>
              <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Plastic</p>
              {swatches(plastic)}
            </div>
          )}
          {steel.length > 0 && (
            <div>
              <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Steel</p>
              {swatches(steel)}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-2">{swatches(group.variants)}</div>
      )}
    </div>
  )
}
