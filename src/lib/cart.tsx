import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { Product } from "@/data/products"

export type CartLine = { product: Product; qty: number }

type Notice = { name: string; key: number }

type CartContextValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (v: boolean) => void
  notice: Notice | null
  add: (product: Product) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function formatZar(amount: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 0,
  }).format(amount)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [open, setOpen] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)

  function add(product: Product) {
    setLines((prev) => {
      const found = prev.find((l) => l.product.id === product.id)
      if (found) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
        )
      }
      return [...prev, { product, qty: 1 }]
    })
    // toast feedback instead of auto-opening the drawer
    setNotice({ name: product.name, key: Date.now() })
  }

  function setQty(id: string, qty: number) {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.product.id !== id)
        : prev.map((l) => (l.product.id === id ? { ...l, qty } : l))
    )
  }

  function remove(id: string) {
    setLines((prev) => prev.filter((l) => l.product.id !== id))
  }

  function clear() {
    setLines([])
  }

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0)
    return {
      lines,
      count,
      subtotal,
      open,
      setOpen,
      notice,
      add,
      setQty,
      remove,
      clear,
    }
  }, [lines, open, notice])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
