import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProduct, salePrice } from '../data/products'

export interface CartLine {
  productId: string
  qty: number
}

type Carts = Record<string, CartLine[]>

interface CartApi {
  lines: (layoutId: string) => CartLine[]
  count: (layoutId: string) => number
  subtotal: (layoutId: string) => number
  add: (layoutId: string, productId: string, qty?: number) => void
  setQty: (layoutId: string, productId: string, qty: number) => void
  remove: (layoutId: string, productId: string) => void
  clear: (layoutId: string) => void
}

const STORAGE_KEY = 'showroom-cart-v1'
const CartContext = createContext<CartApi | null>(null)
const EMPTY: CartLine[] = []

function readStorage(): Carts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Carts
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [carts, setCarts] = useState<Carts>(() => readStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carts))
  }, [carts])

  const api = useMemo<CartApi>(() => {
    const update = (layoutId: string, recipe: (lines: CartLine[]) => CartLine[]) => {
      setCarts((current) => ({
        ...current,
        [layoutId]: recipe(current[layoutId] ?? []),
      }))
    }

    return {
      lines: (layoutId) => carts[layoutId] ?? EMPTY,
      count: (layoutId) =>
        (carts[layoutId] ?? EMPTY).reduce((sum, line) => sum + line.qty, 0),
      subtotal: (layoutId) =>
        (carts[layoutId] ?? EMPTY).reduce((sum, line) => {
          const product = getProduct(line.productId)
          return product ? sum + salePrice(product) * line.qty : sum
        }, 0),
      add: (layoutId, productId, qty = 1) => {
        update(layoutId, (lines) => {
          const found = lines.find((line) => line.productId === productId)
          if (!found) return [...lines, { productId, qty: clamp(qty) }]
          return lines.map((line) =>
            line.productId === productId
              ? { ...line, qty: clamp(line.qty + qty) }
              : line,
          )
        })
      },
      setQty: (layoutId, productId, qty) => {
        update(layoutId, (lines) => {
          if (qty <= 0) return lines.filter((line) => line.productId !== productId)
          return lines.map((line) =>
            line.productId === productId ? { ...line, qty: clamp(qty) } : line,
          )
        })
      },
      remove: (layoutId, productId) => {
        update(layoutId, (lines) => lines.filter((line) => line.productId !== productId))
      },
      clear: (layoutId) => {
        update(layoutId, () => [])
      },
    }
  }, [carts])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart precisa do CartProvider')
  return value
}

function clamp(qty: number) {
  return Math.max(1, Math.min(8, qty))
}
