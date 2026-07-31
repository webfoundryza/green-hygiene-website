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
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
        {trustPoints.map((p) => {
          const Icon = icons[p.icon]
          return (
            <div key={p.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green-deep">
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
