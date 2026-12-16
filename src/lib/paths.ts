export function homePath(layoutId: string) {
  return `/loja/${layoutId}`
}

export function catalogPath(
  layoutId: string,
  query?: Record<string, string | undefined>,
) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value) params.set(key, value)
  }
  const search = params.toString()
  return `/loja/${layoutId}/catalogo${search ? `?${search}` : ''}`
}

export function productPath(layoutId: string, productId: string) {
  return `/loja/${layoutId}/produto/${productId}`
}

export function cartPath(layoutId: string) {
  return `/loja/${layoutId}/sacola`
}

export function proposalPath(layoutId: string) {
  return `/proposta/${layoutId}`
}
