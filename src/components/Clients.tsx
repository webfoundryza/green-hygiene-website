import { clients } from "@/data/site"

const repeated = [...clients, ...clients, ...clients, ...clients]

export function Clients() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground">
          Trusted by leading South African brands
        </p>
      </div>

      <div
        className="relative mt-7 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee-left 18s linear infinite" }}
        >
          {repeated.map((name, i) => (
            <span
              key={i}
              aria-hidden={i >= clients.length || undefined}
              className="inline-flex items-center gap-8 px-6 text-lg font-semibold tracking-tight text-foreground/40 transition-colors hover:text-brand-green-deep sm:text-xl"
            >
              {name}
              <span className="size-1.5 shrink-0 rounded-full bg-brand-green/30" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
