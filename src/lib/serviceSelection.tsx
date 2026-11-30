import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

/**
 * Which services the visitor has added to their request. Shared between the
 * "Add a service" cards and the "Request a service" form.
 */
type ServiceSelection = {
  selected: string[]
  has: (title: string) => boolean
  toggle: (title: string) => void
  add: (title: string) => void
  clear: () => void
}

const Ctx = createContext<ServiceSelection | null>(null)

export function ServiceSelectionProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = useCallback(
    (t: string) => setSelected((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t])),
    []
  )
  const add = useCallback((t: string) => setSelected((prev) => (prev.includes(t) ? prev : [...prev, t])), [])
  const clear = useCallback(() => setSelected([]), [])

  const value = useMemo(
    () => ({ selected, has: (t: string) => selected.includes(t), toggle, add, clear }),
    [selected, toggle, add, clear]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useServiceSelection() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useServiceSelection must be used within ServiceSelectionProvider")
  return ctx
}
