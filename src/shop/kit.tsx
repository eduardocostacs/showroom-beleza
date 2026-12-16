import { Star } from 'lucide-react'
import { discountOf, salePrice, type Product } from '../data/products'
import { formatBRL } from '../lib/format'
import styles from './kit.module.css'

export function Stars({ rating, className }: { rating: number; className?: string }) {
  const full = Math.round(rating)
  return (
    <span className={className} aria-label={`Avaliação ilustrativa ${rating.toFixed(1)} de 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          strokeWidth={1.5}
          fill={index < full ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  )
}

export function PriceTag({ product, className }: { product: Product; className?: string }) {
  const off = discountOf(product)
  return (
    <p className={className}>
      {product.promoPrice ? (
        <>
          <s>{formatBRL(product.price)}</s>
          <strong>{formatBRL(product.promoPrice)}</strong>
          {off > 0 && <em>−{off}%</em>}
        </>
      ) : (
        <strong>{formatBRL(salePrice(product))}</strong>
      )}
    </p>
  )
}

export function Quantity({
  value,
  onChange,
  className,
}: {
  value: number
  onChange: (next: number) => void
  className?: string
}) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <span>{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= 8}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  )
}

export function DemoCheckout({
  open,
  variant,
  count,
  total,
  code,
  onClose,
  onConfirm,
}: {
  open: boolean
  variant: 'sheet' | 'dialog' | 'quiet' | 'warm'
  count: number
  total: number
  code: string | null
  onClose: () => void
  onConfirm: () => void
}) {
  if (!open) return null
  return (
    <div className={styles.overlay} data-variant={variant} role="presentation" onClick={onClose}>
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(event) => event.stopPropagation()}
      >
        {code ? (
          <>
            <p className={styles.kicker}>Simulação concluída</p>
            <h2 id="checkout-title">Pedido {code}</h2>
            <p className={styles.copy}>
              O pedido ficou registrado apenas neste navegador. Nenhum pagamento foi processado e
              nada será enviado.
            </p>
            <button type="button" className={styles.confirm} onClick={onClose}>
              Fechar
            </button>
          </>
        ) : (
          <>
            <p className={styles.kicker}>Finalização demonstrativa</p>
            <h2 id="checkout-title">Confirmar simulação</h2>
            <p className={styles.copy}>
              {count} {count === 1 ? 'item' : 'itens'} · {formatBRL(total)}. Esta etapa não cobra,
              não pede dados pessoais e não conclui uma compra real.
            </p>
            <button type="button" className={styles.confirm} onClick={onConfirm}>
              Confirmar simulação
            </button>
            <button type="button" className={styles.ghost} onClick={onClose}>
              Voltar à sacola
            </button>
          </>
        )}
      </div>
    </div>
  )
}
