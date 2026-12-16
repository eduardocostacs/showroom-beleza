import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { getProduct, products } from '../data/products'
import { filterProducts } from '../lib/catalog'

export type ShopView = 'home' | 'catalog' | 'product' | 'cart'

export function useShopRoute() {
  const { layoutId = '1', productId } = useParams()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const category = params.get('cat') ?? ''
  const sort = params.get('sort') ?? 'destaque'
  const promoOnly = params.get('oferta') === '1'
  const embed = params.get('embed')

  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(patch)) {
      if (!value) next.delete(key)
      else next.set(key, value)
    }
    if (embed) next.set('embed', embed)
    setParams(next, { replace: true })
  }

  const list = useMemo(
    () => filterProducts({ q, category, sort, promoOnly }),
    [q, category, sort, promoOnly],
  )

  return { layoutId, productId, q, category, sort, promoOnly, embed, list, set }
}

export function useProductPage() {
  const { layoutId = '1', productId } = useParams()
  const product = productId ? getProduct(productId) : undefined
  const related = products
    .filter((item) => item.category === product?.category && item.id !== product?.id)
    .slice(0, 3)
  return { layoutId, product, related }
}

export function useTitle(title: string) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}

export function useToast() {
  const [message, setMessage] = useState<string | null>(null)
  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(null), 1700)
    return () => window.clearTimeout(timeout)
  }, [message])
  return { message, show: setMessage }
}

export function orderCode() {
  const number = Math.floor(1000 + Math.random() * 9000)
  return `DEM-2026-${number}`
}
