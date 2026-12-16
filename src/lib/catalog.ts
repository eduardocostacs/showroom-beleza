import {
  categoryLabel,
  products,
  salePrice,
  type CategoryId,
  type Product,
} from '../data/products'
import { fold } from './format'

export type SortId = 'destaque' | 'menor' | 'maior' | 'avaliacao' | 'lancamento'

export const sortOptions: { id: SortId; label: string }[] = [
  { id: 'destaque', label: 'Destaque' },
  { id: 'menor', label: 'Menor preço' },
  { id: 'maior', label: 'Maior preço' },
  { id: 'avaliacao', label: 'Melhor avaliação' },
  { id: 'lancamento', label: 'Lançamentos' },
]

export function filterProducts(options: {
  q?: string
  category?: string
  sort?: string
  promoOnly?: boolean
}) {
  const query = fold(options.q ?? '').trim()
  const list = products.filter((product) => {
    if (options.category && product.category !== options.category) return false
    if (options.promoOnly && !product.promoPrice) return false
    if (!query) return true
    const haystack = fold(
      `${product.name} ${product.description} ${product.story} ${categoryLabel(product.category)}`,
    )
    return haystack.includes(query)
  })

  const sort = (options.sort || 'destaque') as SortId
  return [...list].sort((a, b) => compare(a, b, sort))
}

function compare(a: Product, b: Product, sort: SortId) {
  if (sort === 'menor') return salePrice(a) - salePrice(b)
  if (sort === 'maior') return salePrice(b) - salePrice(a)
  if (sort === 'avaliacao') return b.rating - a.rating || b.reviews - a.reviews
  if (sort === 'lancamento') return Number(b.launch) - Number(a.launch) || b.rating - a.rating
  return Number(b.featured) - Number(a.featured) || b.rating - a.rating
}

export function isCategory(value: string): value is CategoryId {
  return (
    value === 'maquiagem' ||
    value === 'skincare' ||
    value === 'perfumes' ||
    value === 'cabelo' ||
    value === 'corpo' ||
    value === 'acessorios'
  )
}
