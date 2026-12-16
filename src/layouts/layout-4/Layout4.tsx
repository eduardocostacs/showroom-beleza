import { Home, Search, ShoppingBag } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../cart/CartContext'
import { categories, categoryCover, categoryLabel, products } from '../../data/products'
import { asset, demoNote, formatBRL } from '../../lib/format'
import { cartPath, catalogPath, homePath, productPath, proposalPath } from '../../lib/paths'
import { DemoCheckout, PriceTag, Quantity, Stars } from '../../shop/kit'
import { orderCode, useProductPage, useShopRoute, useTitle, useToast, type ShopView } from '../../shop/hooks'
import styles from './Layout4.module.css'

export function Layout4Shop({ view }: { view: ShopView }) {
  useTitle('Soléa — Layout 4')
  return (
    <Shell view={view}>
      {view === 'home' && <HomePage />}
      {view === 'catalog' && <Catalog />}
      {view === 'product' && <Product />}
      {view === 'cart' && <Cart />}
    </Shell>
  )
}

function SunMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.mark}>
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 3.2v2.4M12 18.4v2.4M3.2 12h2.4M18.4 12h2.4M6.1 6.1l1.7 1.7M16.2 16.2l1.7 1.7M17.9 6.1l-1.7 1.7M7.8 16.2l-1.7 1.7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function Shell({ view, children }: { view: ShopView; children: ReactNode }) {
  const route = useShopRoute()
  const cart = useCart()
  const count = cart.count(route.layoutId)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [draft, setDraft] = useState(route.q)
  const { message, show } = useToast()
  const onCatalog = pathname.includes('/catalogo')

  useEffect(() => setDraft(route.q), [route.q])
  useEffect(() => {
    const onAdd = () => show('Na sua sacola')
    window.addEventListener('solea-added', onAdd)
    return () => window.removeEventListener('solea-added', onAdd)
  }, [show])

  function submit(event: FormEvent) {
    event.preventDefault()
    const query = draft.trim()
    if (onCatalog) route.set({ q: query || null })
    else navigate(catalogPath(route.layoutId, { q: query || undefined }))
  }

  return (
    <div className={styles.root} data-embed={route.embed || undefined} data-view={view}>
      <header className={styles.header}>
        <Link to={homePath(route.layoutId)} className={styles.logo}>
          <SunMark />
          Soléa
        </Link>
        <nav className={styles.desktopNav}>
          {categories.slice(0, 5).map((category) => (
            <Link key={category.id} to={catalogPath(route.layoutId, { cat: category.id })}>{category.label}</Link>
          ))}
        </nav>
        <form role="search" className={styles.search} onSubmit={submit}>
          <Search size={16} />
          <label className="srOnly" htmlFor="solea-q">Buscar produtos</label>
          <input id="solea-q" placeholder="O que você procura?" value={draft} onChange={(event) => {
            const value = event.target.value
            setDraft(value)
            if (onCatalog) route.set({ q: value.trim() || null })
          }} />
        </form>
        <Link to={cartPath(route.layoutId)} className={styles.bag} aria-label={`Sacola, ${count} itens`}>
          <ShoppingBag size={18} />
          {count > 0 && <span>{count}</span>}
        </Link>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <SunMark />
        <strong>Soléa</strong>
        <p>Luz morna sobre a rotina. Uma proposta, não uma loja aberta.</p>
        <div>
          <Link to={proposalPath(route.layoutId)}>Esta proposta</Link>
          <Link to="/">Todas as propostas</Link>
        </div>
        <small>{demoNote}</small>
      </footer>
      <nav className={styles.tabbar} aria-label="Navegação da loja">
        <Link to={homePath(route.layoutId)} aria-current={pathname === homePath(route.layoutId) ? 'page' : undefined}><Home size={18} />Início</Link>
        <Link to={catalogPath(route.layoutId)} aria-current={pathname.includes('/catalogo') ? 'page' : undefined}><Search size={18} />Explorar</Link>
        <Link to={cartPath(route.layoutId)} aria-current={pathname.includes('/sacola') ? 'page' : undefined}><ShoppingBag size={18} />Sacola</Link>
      </nav>
      {message && <p className={styles.toast} role="status">{message}</p>}
    </div>
  )
}

function HomePage() {
  const { layoutId } = useShopRoute()
  const featured = products.filter((product) => product.featured)
  const offers = products.filter((product) => product.promoPrice).slice(0, 3)
  return (
    <>
      <section className={styles.hero}>
        <img src={asset('lifestyle/solea-hero.jpg')} alt="" />
        <div className={styles.heroCard}>
          <p>Casa solar</p>
          <h1>Luz morna, pele descansada.</h1>
          <Link to={catalogPath(layoutId)}>Entrar na vitrine</Link>
        </div>
      </section>
      <div className={styles.circles}>
        {categories.map((category) => (
          <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })}>
            <img src={asset(categoryCover[category.id])} alt="" />
            <span>{category.label}</span>
          </Link>
        ))}
      </div>
      <section className={styles.section}>
        <h2>Vitrine</h2>
        <div className={styles.bento}>
          {featured.slice(0, 5).map((product) => (
            <Link key={product.id} to={productPath(layoutId, product.id)} className={styles.tile}>
              <img src={asset(product.image)} alt={product.name} />
              <span>
                {product.launch && <em>Novo</em>}
                <strong>{product.name}</strong>
                <PriceTag product={product} className={styles.price} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.offerBand}>
        <div>
          <p>Ofertas em luz baixa</p>
          <h2>Preços mais gentis, o mesmo catálogo.</h2>
        </div>
        <ul>
          {offers.map((product) => (
            <li key={product.id}>
              <Link to={productPath(layoutId, product.id)}>
                <img src={asset(product.image)} alt="" />
                <span>{product.name}</span>
                <PriceTag product={product} className={styles.price} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.perks}>
        {[
          ['Chega com calma', 'O prazo de alguns dias é só ilustrativo.'],
          ['Embrulho solar', 'A embalagem aparece como gesto, não como serviço real.'],
          ['Troca de apresentação', 'A política existe para a cliente ver a jornada.'],
          ['Sem pagamento', 'A simulação termina neste navegador.'],
        ].map(([title, text]) => (
          <article key={title}><h3>{title}</h3><p>{text}</p></article>
        ))}
      </section>
    </>
  )
}

function Catalog() {
  const route = useShopRoute()
  return (
    <div className={styles.section}>
      <header className={styles.catalogHead}>
        <h1>Explorar</h1>
        <span>{route.list.length} peças</span>
      </header>
      <div className={styles.pills}>
        <button type="button" aria-pressed={!route.category} onClick={() => route.set({ cat: null })}>Tudo</button>
        {categories.map((category) => (
          <button key={category.id} type="button" aria-pressed={route.category === category.id} onClick={() => route.set({ cat: route.category === category.id ? null : category.id })}>
            {category.label}
          </button>
        ))}
        <button type="button" aria-pressed={route.promoOnly} onClick={() => route.set({ oferta: route.promoOnly ? null : '1' })}>Ofertas</button>
        <select aria-label="Ordenar produtos" value={route.sort} onChange={(event) => route.set({ sort: event.target.value === 'destaque' ? null : event.target.value })}>
          <option value="destaque">Destaque</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
          <option value="avaliacao">Melhor avaliação</option>
          <option value="lancamento">Lançamentos</option>
        </select>
      </div>
      {route.list.length === 0 ? (
        <div className={styles.empty}>
          <p>Nada por aqui com esse filtro.</p>
          <button type="button" onClick={() => route.set({ q: null, cat: null, oferta: null })}>Limpar</button>
        </div>
      ) : (
        <div className={styles.grid}>
          {route.list.map((product) => (
            <Link key={product.id} to={productPath(route.layoutId, product.id)} className={styles.tile}>
              <img src={asset(product.image)} alt={product.name} />
              <span>
                <small>{categoryLabel(product.category)}</small>
                <strong>{product.name}</strong>
                <PriceTag product={product} className={styles.price} />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function Product() {
  const { layoutId, product, related } = useProductPage()
  const cart = useCart()
  const [qty, setQty] = useState(1)
  const [photo, setPhoto] = useState(0)
  if (!product) return <div className={styles.empty}><h1>Essa peça saiu da vitrine.</h1><Link to={catalogPath(layoutId)}>Voltar</Link></div>
  return (
    <article className={styles.product}>
      <div className={styles.frame}>
        <img src={asset(product.gallery[photo] ?? product.image)} alt={product.name} />
        {product.gallery.length > 1 && (
          <div className={styles.dots}>
            {product.gallery.map((src, index) => (
              <button key={src} type="button" data-active={photo === index} onClick={() => setPhoto(index)} aria-label={`Foto ${index + 1}`}>
                <img src={asset(src)} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.copy}>
        <p>{categoryLabel(product.category)}</p>
        <h1>{product.name}</h1>
        <Stars rating={product.rating} className={styles.stars} />
        <span>{product.reviews} avaliações ilustrativas</span>
        <PriceTag product={product} className={styles.price} />
        <p className={styles.story}>{product.story}</p>
        <ul>
          <li>{product.finish}</li>
          <li>{product.size}</li>
          <li>Entrega ilustrativa em 3 a 7 dias úteis</li>
        </ul>
        <div className={styles.buybar}>
          <Quantity value={qty} onChange={setQty} className={styles.qty} />
          <button type="button" onClick={() => { cart.add(layoutId, product.id, qty); window.dispatchEvent(new Event('solea-added')) }}>
            Adicionar à sacola
          </button>
        </div>
        <small>Nada é cobrado. O pedido é uma simulação.</small>
        <div className={styles.related}>
          {related.map((item) => (
            <Link key={item.id} to={productPath(layoutId, item.id)}>
              <img src={asset(item.image)} alt="" />
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}

function Cart() {
  const { layoutId } = useShopRoute()
  const cart = useCart()
  const lines = cart.lines(layoutId)
  const total = cart.subtotal(layoutId)
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  if (lines.length === 0 && !open) {
    return <div className={styles.empty}><h1>Sacola ainda clara.</h1><Link to={catalogPath(layoutId)}>Continuar na vitrine</Link></div>
  }
  return (
    <div className={styles.cart}>
      <h1>Sacola</h1>
      <ul>
        {lines.map((line) => {
          const product = products.find((item) => item.id === line.productId)
          if (!product) return null
          return (
            <li key={line.productId}>
              <img src={asset(product.image)} alt="" />
              <div>
                <Link to={productPath(layoutId, product.id)}>{product.name}</Link>
                <PriceTag product={product} className={styles.price} />
                <Quantity value={line.qty} onChange={(qty) => cart.setQty(layoutId, product.id, qty)} className={styles.qty} />
                <button type="button" onClick={() => cart.remove(layoutId, product.id)}>Remover</button>
              </div>
            </li>
          )
        })}
      </ul>
      <aside>
        <p><span>Subtotal</span><strong>{formatBRL(total)}</strong></p>
        <p><span>Total</span><strong>{formatBRL(total)}</strong></p>
        <button type="button" onClick={() => { setCode(null); setOpen(true) }}>Simular finalização</button>
        <Link to={homePath(layoutId)}>Continuar comprando</Link>
        <small>{demoNote}</small>
      </aside>
      <DemoCheckout open={open} variant="warm" count={cart.count(layoutId)} total={total} code={code} onClose={() => { setOpen(false); setCode(null) }} onConfirm={() => { setCode(orderCode()); cart.clear(layoutId) }} />
    </div>
  )
}
