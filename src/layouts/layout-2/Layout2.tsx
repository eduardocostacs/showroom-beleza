import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../cart/CartContext'
import { categories, categoryCover, categoryLabel, products } from '../../data/products'
import { asset, demoNote, formatBRL } from '../../lib/format'
import { cartPath, catalogPath, homePath, productPath, proposalPath } from '../../lib/paths'
import { DemoCheckout, PriceTag, Quantity, Stars } from '../../shop/kit'
import { orderCode, useProductPage, useShopRoute, useTitle, useToast, type ShopView } from '../../shop/hooks'
import styles from './Layout2.module.css'

export function Layout2Shop({ view }: { view: ShopView }) {
  useTitle('Coralina — Layout 2')
  return (
    <Shell view={view}>
      {view === 'home' && <Home />}
      {view === 'catalog' && <Catalog />}
      {view === 'product' && <Product />}
      {view === 'cart' && <Cart />}
    </Shell>
  )
}

function Shell({ view, children }: { view: ShopView; children: ReactNode }) {
  const route = useShopRoute()
  const cart = useCart()
  const count = cart.count(route.layoutId)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const [draft, setDraft] = useState(route.q)
  const { message, show } = useToast()

  useEffect(() => setDraft(route.q), [route.q])
  useEffect(() => {
    if (!menu) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])
  useEffect(() => {
    const onAdd = () => show('Adicionado à sacola')
    window.addEventListener('coralina-added', onAdd)
    return () => window.removeEventListener('coralina-added', onAdd)
  }, [show])

  const onCatalog = pathname.includes('/catalogo')

  function submit(event: FormEvent) {
    event.preventDefault()
    const query = draft.trim()
    if (onCatalog) route.set({ q: query || null })
    else navigate(catalogPath(route.layoutId, { q: query || undefined }))
  }

  return (
    <div className={styles.root} data-embed={route.embed || undefined} data-view={view}>
      <header className={styles.header}>
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.track}>
            {Array.from({ length: 2 }, (_, index) => (
              <span key={index}>Lançamentos da semana · Até 30% na seleção demonstrativa · Frete ilustrativo · </span>
            ))}
          </div>
        </div>
        <div className={styles.bar}>
          <button type="button" className={styles.menuBtn} aria-label="Abrir menu" onClick={() => setMenu(true)}>
            <Menu strokeWidth={2} />
          </button>
          <Link to={homePath(route.layoutId)} className={styles.logo}>
            Coralina
          </Link>
          <form role="search" className={styles.search} onSubmit={submit}>
            <Search size={16} />
            <label className="srOnly" htmlFor="coralina-q">
              Buscar produtos
            </label>
            <input
              id="coralina-q"
              placeholder="Buscar produtos"
              value={draft}
              onChange={(event) => {
                const value = event.target.value
                setDraft(value)
                if (onCatalog) route.set({ q: value.trim() || null })
              }}
            />
          </form>
          <Link to={cartPath(route.layoutId)} className={styles.bag} aria-label={`Sacola, ${count} itens`}>
            <ShoppingBag size={18} />
            <span>Sacola</span>
            {count > 0 && <em>{count}</em>}
          </Link>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <strong>Coralina</strong>
        <p>Cor com presença, sem excesso. Proposta comercial para uma casa de beleza.</p>
        <div>
          <Link to={proposalPath(route.layoutId)}>Esta proposta</Link>
          <Link to="/">Todas as propostas</Link>
        </div>
        <small>{demoNote}</small>
      </footer>
      <nav className={styles.tabbar} aria-label="Navegação da loja">
        <Link to={homePath(route.layoutId)} aria-current={pathname === homePath(route.layoutId) ? 'page' : undefined}>
          Início
        </Link>
        <Link to={catalogPath(route.layoutId, { oferta: '1' })}>Ofertas</Link>
        <button type="button" onClick={() => setMenu(true)}>
          Menu
        </button>
        <Link to={cartPath(route.layoutId)} aria-current={pathname.includes('/sacola') ? 'page' : undefined}>
          Sacola{count > 0 ? ` (${count})` : ''}
        </Link>
      </nav>
      {menu && (
        <div className={styles.drawer} role="dialog" aria-label="Menu">
          <button type="button" className={styles.close} aria-label="Fechar menu" onClick={() => setMenu(false)}>
            <X />
          </button>
          {categories.map((category) => (
            <Link key={category.id} to={catalogPath(route.layoutId, { cat: category.id })} onClick={() => setMenu(false)}>
              {category.label}
            </Link>
          ))}
          <Link to={catalogPath(route.layoutId, { oferta: '1' })} onClick={() => setMenu(false)}>
            Ofertas
          </Link>
          <Link to="/" onClick={() => setMenu(false)}>
            Apresentação
          </Link>
        </div>
      )}
      {message && (
        <p className={styles.toast} role="status">
          {message}
        </p>
      )}
    </div>
  )
}

function Home() {
  const { layoutId } = useShopRoute()
  const cart = useCart()
  const offers = products.filter((product) => product.promoPrice).slice(0, 4)
  const launches = products.filter((product) => product.launch)
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.deal}>
          <div>
            <p>Oferta da casa</p>
            <h1>Até 30% na seleção de cuidado.</h1>
            <Link to={catalogPath(layoutId, { oferta: '1' })}>Aproveitar ofertas</Link>
          </div>
          <img src={asset('lifestyle/coralina-hero.jpg')} alt="" />
        </div>
      </section>
      <section className={styles.tiles}>
        {categories.map((category) => (
          <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })}>
            <img src={asset(categoryCover[category.id])} alt="" />
            <span>{category.label}</span>
          </Link>
        ))}
      </section>
      <section className={styles.block}>
        <header>
          <h2>Em oferta</h2>
          <Link to={catalogPath(layoutId, { oferta: '1' })}>Ver todas</Link>
        </header>
        <div className={styles.grid}>
          {offers.map((product) => (
            <RetailCard key={product.id} layoutId={layoutId} productId={product.id} onAdd={() => {
              cart.add(layoutId, product.id, 1)
              window.dispatchEvent(new Event('coralina-added'))
            }} />
          ))}
        </div>
      </section>
      <section className={styles.launch}>
        <img src={asset('lifestyle/coralina-still.jpg')} alt="" />
        <div>
          <p>Acabou de chegar</p>
          <h2>Âmbar, bruma e novos véus.</h2>
          <ul>
            {launches.map((product) => (
              <li key={product.id}>
                <Link to={productPath(layoutId, product.id)}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className={styles.benefits}>
        {[
          ['Frete ilustrativo', 'Capitais em alguns dias úteis, só na simulação.'],
          ['Ofertas visíveis', 'O desconto aparece no card, no preço e no total.'],
          ['Retirada de apresentação', 'O fluxo existe. Nenhum pedido sai da tela.'],
          ['Compra simulada', 'A sacola fecha sem cobrança e sem dados pessoais.'],
        ].map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  )
}

function RetailCard({
  layoutId,
  productId,
  onAdd,
}: {
  layoutId: string
  productId: string
  onAdd?: () => void
}) {
  const product = products.find((item) => item.id === productId)!
  const off = product.promoPrice ? Math.round((1 - product.promoPrice / product.price) * 100) : 0
  return (
    <article className={styles.card}>
      <Link to={productPath(layoutId, product.id)} className={styles.media}>
        <img src={asset(product.image)} alt={product.name} />
        {off > 0 && <em>−{off}%</em>}
        {product.launch && !off && <em className={styles.new}>Novo</em>}
      </Link>
      <div>
        <Link to={productPath(layoutId, product.id)}>{product.name}</Link>
        <PriceTag product={product} className={styles.price} />
        {onAdd && (
          <button type="button" onClick={onAdd}>
            Comprar
          </button>
        )}
      </div>
    </article>
  )
}

function Catalog() {
  const route = useShopRoute()
  const cart = useCart()
  return (
    <div className={styles.block}>
      <header>
        <h1>Catálogo</h1>
        <span>{route.list.length} peças</span>
      </header>
      <div className={styles.filters}>
        <button type="button" aria-pressed={!route.category && !route.promoOnly} onClick={() => route.set({ cat: null, oferta: null })}>
          Tudo
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={route.category === category.id}
            onClick={() => route.set({ cat: route.category === category.id ? null : category.id, oferta: null })}
          >
            {category.label}
          </button>
        ))}
        <button type="button" aria-pressed={route.promoOnly} onClick={() => route.set({ oferta: route.promoOnly ? null : '1', cat: null })}>
          Ofertas
        </button>
        <select
          aria-label="Ordenar produtos"
          value={route.sort}
          onChange={(event) => route.set({ sort: event.target.value === 'destaque' ? null : event.target.value })}
        >
          <option value="destaque">Destaque</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
          <option value="avaliacao">Melhor avaliação</option>
          <option value="lancamento">Lançamentos</option>
        </select>
      </div>
      {route.list.length === 0 ? (
        <div className={styles.empty}>
          <p>Nenhum resultado para essa busca.</p>
          <button type="button" onClick={() => route.set({ q: null, cat: null, oferta: null })}>
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {route.list.map((product) => (
            <RetailCard
              key={product.id}
              layoutId={route.layoutId}
              productId={product.id}
              onAdd={() => {
                cart.add(route.layoutId, product.id, 1)
                window.dispatchEvent(new Event('coralina-added'))
              }}
            />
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
  if (!product) {
    return (
      <div className={styles.empty}>
        <h1>Produto fora da seleção.</h1>
        <Link to={catalogPath(layoutId)}>Ir ao catálogo</Link>
      </div>
    )
  }
  return (
    <article className={styles.product}>
      <div className={styles.gallery}>
        <img src={asset(product.gallery[photo] ?? product.image)} alt={product.name} />
        {product.gallery.length > 1 && (
          <div>
            {product.gallery.map((src, index) => (
              <button key={src} type="button" data-active={index === photo} onClick={() => setPhoto(index)} aria-label={`Foto ${index + 1}`}>
                <img src={asset(src)} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={styles.info}>
        <p>{categoryLabel(product.category)}{product.launch ? ' · Lançamento' : ''}</p>
        <h1>{product.name}</h1>
        <Stars rating={product.rating} className={styles.stars} />
        <span className={styles.reviews}>{product.reviews} avaliações ilustrativas</span>
        <PriceTag product={product} className={styles.priceLg} />
        <p className={styles.story}>{product.story}</p>
        <ul>
          <li>{product.finish}</li>
          <li>{product.size}</li>
          <li>Entrega ilustrativa em 3 a 7 dias úteis</li>
        </ul>
        <div className={styles.buybar}>
          <Quantity value={qty} onChange={setQty} className={styles.qty} />
          <button
            type="button"
            onClick={() => {
              cart.add(layoutId, product.id, qty)
              window.dispatchEvent(new Event('coralina-added'))
            }}
          >
            Adicionar à sacola
          </button>
        </div>
        <small>Nenhum pedido desta apresentação é cobrado ou despachado.</small>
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
    return (
      <div className={styles.empty}>
        <h1>Sua sacola está vazia.</h1>
        <Link to={catalogPath(layoutId)}>Continuar comprando</Link>
      </div>
    )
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
                <button type="button" onClick={() => cart.remove(layoutId, product.id)}>
                  Remover
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      <aside>
        <p><span>Subtotal</span><strong>{formatBRL(total)}</strong></p>
        <p><span>Entrega</span><strong>Ilustrativa</strong></p>
        <p><span>Total</span><strong>{formatBRL(total)}</strong></p>
        <button type="button" onClick={() => { setCode(null); setOpen(true) }}>Simular finalização</button>
        <Link to={homePath(layoutId)}>Continuar comprando</Link>
        <small>{demoNote}</small>
      </aside>
      <DemoCheckout
        open={open}
        variant="dialog"
        count={cart.count(layoutId)}
        total={total}
        code={code}
        onClose={() => { setOpen(false); setCode(null) }}
        onConfirm={() => { setCode(orderCode()); cart.clear(layoutId) }}
      />
    </div>
  )
}
