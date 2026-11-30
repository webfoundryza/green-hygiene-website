import { Link } from "react-router-dom"
import { ArrowRight, ShoppingBasket } from "lucide-react"
import { treeSign } from "@/data/site"
import { useServiceSelection } from "@/lib/serviceSelection"
import { cn } from "@/lib/utils"

/**
 * The sign hanging from the hero tree's lower limbs ("Hygiene that grows on
 * you."). Sized in container-query units so it scales with the tree, both in
 * the hero and while the tree is zoomed in during the intro.
 */
export function TreeSign({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { selected } = useServiceSelection()
  const n = selected.length
  return (
    <div
      className={cn(
        "sign-drop absolute left-[10%] top-[69%] w-[80%] sm:left-[20%] sm:w-[60%]",
        className
      )}
    >
      <div key={n} className={cn("overflow-hidden rounded-[max(14px,3.2cqw)] bg-background/95 text-center shadow-xl shadow-black/10 ring-1 ring-border backdrop-blur", n > 0 && "sign-bump")}>
        <div className="h-[max(4px,0.8cqw)] w-full brand-swoosh" aria-hidden />
        <div className="px-[max(12px,3cqw)] py-[max(10px,2.4cqw)]">
          <p className="text-[max(10px,1.9cqw)] font-semibold uppercase tracking-wider text-brand-green-ink">
            {treeSign.eyebrow}
          </p>
          <h1 className="mt-[0.5cqw] text-[max(17px,4.4cqw)] font-semibold leading-[1.1] tracking-tight text-foreground">
            {treeSign.headline}
          </h1>
          <p className="mt-[0.8cqw] hidden text-[max(11px,2.2cqw)] leading-snug text-muted-foreground sm:block">
            {treeSign.body}
          </p>
          <div className="mt-[max(8px,1.8cqw)] flex flex-wrap items-center justify-center gap-[max(6px,1.2cqw)]">
            <Link
              to="/shop"
              onClick={onNavigate}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-[max(12px,2.4cqw)] py-[max(6px,1.1cqw)] text-[max(12px,2.2cqw)] font-semibold text-primary-foreground transition-colors hover:bg-[#276a1d]"
            >
              {treeSign.shopCta}
              <ArrowRight className="size-[max(14px,2.4cqw)]" aria-hidden />
            </Link>
            <Link
              to={{ pathname: "/", hash: "#contact" }}
              onClick={onNavigate}
              className="inline-flex min-h-9 items-center rounded-full border border-border bg-background px-[max(12px,2.4cqw)] py-[max(6px,1.1cqw)] text-[max(12px,2.2cqw)] font-semibold text-foreground transition-colors hover:border-brand-green-ink hover:text-brand-green-ink"
            >
              {n > 0 ? `Request ${n} service${n === 1 ? "" : "s"}` : treeSign.enquireCta}
            </Link>
          </div>
          <p className="mt-[max(6px,1.2cqw)] flex items-center justify-center gap-1.5 text-[max(11px,1.9cqw)] text-muted-foreground" aria-live="polite">
            <ShoppingBasket className="size-[max(13px,2.2cqw)] text-brand-green-ink" aria-hidden />
            {n > 0 ? `${n} picked: ${selected.join(", ")}` : "Pick a fruit to add that service"}
          </p>
        </div>
      </div>
    </div>
  )
}
