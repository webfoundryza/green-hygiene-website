import { Leaf, Receipt, ShieldCheck, Truck, type LucideIcon } from "lucide-react"
import { trustPoints } from "@/data/site"
import { Reveal } from "@/components/Reveal"

const icons: Record<string, LucideIcon> = {
  truck: Truck,
  receipt: Receipt,
  shield: ShieldCheck,
  leaf: Leaf,
}

export function TrustBar({ className = "" }: { className?: string }) {
  return (
    <Reveal className={className}>
      <div className="grid gap-5 rounded-3xl bg-white p-5 shadow-lg shadow-black/[0.04] ring-1 ring-border sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
        {trustPoints.map((p) => {
          const Icon = icons[p.icon]
          return (
            <div key={p.title} className="flex items-start gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-brand-green-ink">
                <Icon className="size-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {p.title}
                </div>
                <div className="mt-0.5 text-sm leading-snug text-muted-foreground">
                  {p.body}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Reveal>
  )
}
