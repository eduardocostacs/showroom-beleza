import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../cart/CartContext'
import {
  categories,
  categoryCover,
  categoryLabel,
  discountOf,
  products,
} from '../../data/products'
import { asset, demoNote, fold, formatBRL } from '../../lib/format'
import { cartPath, catalogPath, homePath, productPath, proposalPath } from '../../lib/paths'
import { DemoCheckout, PriceTag, Quantity, Stars } from '../../shop/kit'
import { orderCode, useProductPage, useShopRoute, useTitle, useToast, type ShopView } from '../../shop/hooks'
import styles from './Layout1.module.css'

export function Layout1Shop({ view }: { view: ShopView }) {
  useTitle('Aurélia — Layout 1')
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
  const { layoutId, embed, q } = useShopRoute()
  const cart = useCart()
  const count = cart.count(layoutId)
  const [menu, setMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const { message, show } = useToast()

  useEffect(() => {
    if (!menu && !searchOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu, searchOpen])

  return (
    <div className={styles.root} data-embed={embed || undefined} data-view={view}>
      <header className={styles.header}>
        <p className={styles.announce}>Edição demonstrativa · coleção 2026</p>
        <div className={styles.bar}>
          <button type="button" className={styles.menuBtn} aria-label="Abrir menu" onClick={() => setMenu(true)}>
            <Menu strokeWidth={1.5} />
          </button>
          <nav className={styles.nav} aria-label="Categorias">
            {categories.slice(0, 4).map((category) => (
              <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })}>
                {category.label}
              </Link>
            ))}
          </nav>
          <Link to={homePath(layoutId)} className={styles.logo}>
            Aurélia
          </Link>
          <div className={styles.icons}>
            <button type="button" className={styles.iconBtn} aria-label="Buscar" onClick={() => setSearchOpen(true)}>
              <Search strokeWidth={1.5} />
            </button>
            <Link to={cartPath(layoutId)} className={styles.bag} aria-label={`Sacola, ${count} itens`}>
              <ShoppingBag strokeWidth={1.5} />
              {count > 0 && <span className={styles.badge}>{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p className={styles.footBrand}>Aurélia</p>
        <p>Beleza em tom rosa. Uma proposta de identidade, não uma loja em operação.</p>
        <div className={styles.footLinks}>
          <Link to={proposalPath(layoutId)}>Esta proposta</Link>
          <Link to="/">Todas as propostas</Link>
          <Link to={catalogPath(layoutId)}>Catálogo</Link>
        </div>
        <p className={styles.footNote}>{demoNote}</p>
      </footer>
      <nav className={styles.tabbar} aria-label="Navegação da loja">
        <Link to={homePath(layoutId)} aria-current={pathname === homePath(layoutId) ? 'page' : undefined}>
          Início
        </Link>
        <Link to={catalogPath(layoutId)} aria-current={pathname.includes('/catalogo') ? 'page' : undefined}>
          Catálogo
        </Link>
        <button type="button" onClick={() => setSearchOpen(true)}>
          Busca
        </button>
        <Link to={cartPath(layoutId)} aria-current={pathname.includes('/sacola') ? 'page' : undefined}>
          Sacola
        </Link>
      </nav>
      {menu && (
        <div className={styles.drawer} role="dialog" aria-label="Menu">
          <div className={styles.drawerHead}>
            <span>Menu</span>
            <button type="button" aria-label="Fechar menu" onClick={() => setMenu(false)}>
              <X strokeWidth={1.5} />
            </button>
          </div>
          {categories.map((category) => (
            <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })} onClick={() => setMenu(false)}>
              {category.label}
            </Link>
          ))}
          <Link to={proposalPath(layoutId)} onClick={() => setMenu(false)}>
            Esta proposta
          </Link>
          <Link to="/" onClick={() => setMenu(false)}>
            Todas as propostas
          </Link>
        </div>
      )}
      {searchOpen && (
        <SearchOverlay
          initial={q}
          layoutId={layoutId}
          onClose={() => setSearchOpen(false)}
        />
      )}
      {message && (
        <p className={styles.toast} role="status">
          {message}
        </p>
      )}
      <ToastBridge show={show} />
    </div>
  )
}

function ToastBridge({ show }: { show: (message: string) => void }) {
  useEffect(() => {
    const onAdd = () => show('Adicionado à sacola')
    window.addEventListener('aurelia-added', onAdd)
    return () => window.removeEventListener('aurelia-added', onAdd)
  }, [show])
  return null
}

export function notifyAdded() {
  window.dispatchEvent(new Event('aurelia-added'))
}

function SearchOverlay({
  initial,
  layoutId,
  onClose,
}: {
  initial: string
  layoutId: string
  onClose: () => void
}) {
  const [value, setValue] = useState(initial)
  const navigate = useNavigate()
  const results = products
    .filter((product) => fold(product.name).includes(fold(value.trim())))
    .slice(0, 6)

  return (
    <div className={styles.searchLayer} role="dialog" aria-label="Buscar produtos">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          navigate(catalogPath(layoutId, { q: value.trim() || undefined }))
          onClose()
        }}
      >
        <label className="srOnly" htmlFor="aurelia-search">
          Buscar produtos
        </label>
        <input
          id="aurelia-search"
          autoFocus
          placeholder="Buscar na casa"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button type="button" aria-label="Fechar busca" onClick={onClose}>
          <X strokeWidth={1.5} />
        </button>
      </form>
      <ul className={styles.searchList}>
        {results.map((product) => (
          <li key={product.id}>
            <Link to={productPath(layoutId, product.id)} onClick={onClose}>
              <img src={asset(product.image)} alt="" />
              <span>
                {product.name}
                <small>{categoryLabel(product.category)}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Home() {
  const { layoutId } = useShopRoute()
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const launches = products.filter((product) => product.launch)
  const offers = products.filter((product) => product.promoPrice).slice(0, 2)
  return (
    <>
      <section className={styles.hero}>
        <img src={asset('lifestyle/aurelia-hero.jpg')} alt="" />
        <div className={styles.heroVeil} />
        <div className={styles.heroCopy}>
          <p>Coleção rosada</p>
          <h1>A pele em luz calma.</h1>
          <Link to={catalogPath(layoutId)}>Ver a seleção</Link>
        </div>
      </section>
      <section className={styles.cats}>
        <div className={styles.wrap}>
          <header className={styles.secHead}>
            <h2>Categorias</h2>
            <Link to={catalogPath(layoutId)}>Tudo</Link>
          </header>
          <div className={styles.catRow}>
            {categories.map((category) => (
              <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })} className={styles.cat}>
                <img src={asset(categoryCover[category.id])} alt="" />
                <span>{category.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className={styles.wrap}>
          <header className={styles.secHead}>
            <h2>Seleção da casa</h2>
          </header>
          <div className={styles.grid}>
            {featured.map((product) => (
              <ProductCard key={product.id} layoutId={layoutId} productId={product.id} />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.launchBand}>
        <div className={styles.wrap}>
          <header className={styles.secHead}>
            <h2>Chegou agora</h2>
          </header>
          <div className={styles.launchRow}>
            {launches.map((product) => (
              <Link key={product.id} to={productPath(layoutId, product.id)} className={styles.launchCard}>
                <img src={asset(product.image)} alt="" />
                <span>Novo</span>
                <strong>{product.name}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.offer}>
        <div className={styles.wrap}>
          <div className={styles.offerCopy}>
            <p>Ofertas da semana</p>
            <h2>Um rosa mais acessível, só nesta vitrine.</h2>
          </div>
          <div className={styles.offerGrid}>
            {offers.map((product) => (
              <ProductCard key={product.id} layoutId={layoutId} productId={product.id} />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.benefits}>
        <div className={styles.wrap}>
          {[
            ['Envio ilustrativo', 'Um prazo de 3 a 7 dias úteis, apenas para compor a jornada.'],
            ['Embalagem de apresentação', 'O gesto de presente aparece na experiência, sem operação real.'],
            ['Troca demonstrativa', 'A política de 30 dias existe para mostrar o serviço.'],
            ['Sem cobrança', 'Nenhum pagamento é processado neste showroom.'],
          ].map(([title, text]) => (
            <article key={title} className={styles.benefit}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <figure className={styles.editorial}>
        <img src={asset('lifestyle/aurelia-still.jpg')} alt="" />
        <figcaption>Luz, textura e um rosa que não grita.</figcaption>
      </figure>
    </>
  )
}

function ProductCard({ layoutId, productId }: { layoutId: string; productId: string }) {
  const product = products.find((item) => item.id === productId)!
  return (
    <Link to={productPath(layoutId, product.id)} className={styles.card}>
      <span className={styles.cardMedia}>
        <img src={asset(product.image)} alt={product.name} />
        {product.launch && <em>Novo</em>}
      </span>
      <span className={styles.cardBody}>
        <strong>{product.name}</strong>
        <PriceTag product={product} className={styles.price} />
      </span>
    </Link>
  )
}

function Catalog() {
  const route = useShopRoute()
  return (
    <div className={styles.wrap}>
      <header className={styles.secHead}>
        <h1>Catálogo</h1>
        <span>
          {route.list.length} {route.list.length === 1 ? 'peça' : 'peças'}
        </span>
      </header>
      <Filters />
      {route.list.length === 0 ? (
        <Empty onClear={() => route.set({ q: null, cat: null, oferta: null })} />
      ) : (
        <div className={styles.grid}>
          {route.list.map((product) => (
            <ProductCard key={product.id} layoutId={route.layoutId} productId={product.id} />
          ))}
        </div>
      )}
    </div>
  )
}

function Filters() {
  const route = useShopRoute()
  return (
    <div className={styles.filters}>
      <div className={styles.catRow}>
        <button type="button" className={styles.chip} aria-pressed={!route.category} onClick={() => route.set({ cat: null })}>
          Tudo
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={styles.chip}
            aria-pressed={route.category === category.id}
            onClick={() => route.set({ cat: route.category === category.id ? null : category.id })}
          >
            {category.label}
          </button>
        ))}
        <button
          type="button"
          className={styles.chip}
          aria-pressed={route.promoOnly}
          onClick={() => route.set({ oferta: route.promoOnly ? null : '1' })}
        >
          Ofertas
        </button>
      </div>
      <label>
        <span className="srOnly">Ordenar produtos</span>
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
      </label>
    </div>
  )
}

function Empty({ onClear }: { onClear: () => void }) {
  return (
    <div className={styles.empty}>
      <p>Nenhum produto com esses filtros.</p>
      <button type="button" onClick={onClear}>
        Limpar busca
      </button>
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
      <div className={styles.notFound}>
        <h1>Esta peça não está na coleção.</h1>
        <Link to={catalogPath(layoutId)}>Voltar ao catálogo</Link>
      </div>
    )
  }
  const gallery = product.gallery
  return (
    <article className={styles.product}>
      <figure className={styles.productFigure}>
        <img src={asset(gallery[photo] ?? product.image)} alt={product.name} />
      </figure>
      {gallery.length > 1 && (
        <div className={styles.thumbs}>
          {gallery.map((src, index) => (
            <button key={src} type="button" aria-label={`Foto ${index + 1}`} onClick={() => setPhoto(index)} data-active={index === photo}>
              <img src={asset(src)} alt="" />
            </button>
          ))}
        </div>
      )}
      <div className={styles.wrap}>
        <p className={styles.kicker}>{categoryLabel(product.category)}</p>
        <h1>{product.name}</h1>
        <div className={styles.meta}>
          <Stars rating={product.rating} className={styles.stars} />
          <span>
            {product.rating.toFixed(1)} · {product.reviews} avaliações ilustrativas
          </span>
        </div>
        <PriceTag product={product} className={styles.price} />
        {product.promoPrice && <p className={styles.kicker}>{discountOf(product)}% nesta seleção demonstrativa</p>}
        <p className={styles.story}>{product.story}</p>
        <dl>
          <div>
            <dt>Acabamento</dt>
            <dd>{product.finish}</dd>
          </div>
          <div>
            <dt>Conteúdo</dt>
            <dd>{product.size}</dd>
          </div>
        </dl>
        <ul className={styles.delivery}>
          <li>Envio ilustrativo em 3 a 7 dias úteis para capitais.</li>
          <li>Retirada demonstrativa sem custo. Nada é despachado.</li>
        </ul>
        <div className={styles.buybar}>
          <Quantity value={qty} onChange={setQty} className={styles.qty} />
          <button
            type="button"
            onClick={() => {
              cart.add(layoutId, product.id, qty)
              notifyAdded()
            }}
          >
            Adicionar à sacola
          </button>
        </div>
        {related.length > 0 && (
          <section className={styles.related}>
            <h2>Na mesma casa</h2>
            <div className={styles.grid}>
              {related.map((item) => (
                <ProductCard key={item.id} layoutId={layoutId} productId={item.id} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}

function Cart() {
  const { layoutId } = useShopRoute()
  const cart = useCart()
  const lines = cart.lines(layoutId)
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const total = cart.subtotal(layoutId)
  if (lines.length === 0 && !code) {
    return (
      <div className={styles.empty}>
        <h1>Sua sacola está vazia.</h1>
        <Link to={catalogPath(layoutId)}>Continuar na seleção</Link>
      </div>
    )
  }
  return (
    <div className={styles.wrap}>
      <header className={styles.secHead}>
        <h1>Sacola</h1>
      </header>
      <ul>
        {lines.map((line) => {
          const product = products.find((item) => item.id === line.productId)
          if (!product) return null
          return (
            <li key={line.productId} className={styles.cartLine}>
              <img src={asset(product.image)} alt="" />
              <div>
                <Link to={productPath(layoutId, product.id)}>{product.name}</Link>
                <PriceTag product={product} className={styles.price} />
                <Quantity
                  value={line.qty}
                  onChange={(qty) => cart.setQty(layoutId, product.id, qty)}
                  className={styles.qty}
                />
                <button type="button" onClick={() => cart.remove(layoutId, product.id)}>
                  Remover
                </button>
              </div>
            </li>
          )
        })}
      </ul>
      <aside className={styles.summary}>
        <p>
          <span>Subtotal</span>
          <strong>{formatBRL(total)}</strong>
        </p>
        <p>
          <span>Entrega ilustrativa</span>
          <strong>Sem custo</strong>
        </p>
        <p>
          <span>Total</span>
          <strong>{formatBRL(total)}</strong>
        </p>
        <button
          type="button"
          onClick={() => {
            setCode(null)
            setOpen(true)
          }}
        >
          Simular finalização
        </button>
        <Link to={catalogPath(layoutId)}>Continuar comprando</Link>
        <small>{demoNote}</small>
      </aside>
      <DemoCheckout
        open={open}
        variant="sheet"
        count={cart.count(layoutId)}
        total={total}
        code={code}
        onClose={() => {
          setOpen(false)
          setCode(null)
        }}
        onConfirm={() => {
          setCode(orderCode())
          cart.clear(layoutId)
        }}
      />
    </div>
  )
}
