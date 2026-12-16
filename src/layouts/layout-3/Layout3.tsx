import { Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../cart/CartContext'
import { categories, categoryLabel, products } from '../../data/products'
import { asset, demoNote, formatBRL } from '../../lib/format'
import { cartPath, catalogPath, homePath, productPath, proposalPath } from '../../lib/paths'
import { DemoCheckout, PriceTag, Quantity, Stars } from '../../shop/kit'
import { orderCode, useProductPage, useShopRoute, useTitle, useToast, type ShopView } from '../../shop/hooks'
import styles from './Layout3.module.css'

export function Layout3Shop({ view }: { view: ShopView }) {
  useTitle('Verdea — Layout 3')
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
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const [seeking, setSeeking] = useState(false)
  const [draft, setDraft] = useState(route.q)
  const { message, show } = useToast()
  const onCatalog = pathname.includes('/catalogo')

  useEffect(() => setDraft(route.q), [route.q])
  useEffect(() => {
    const onAdd = () => show('Colocado na sacola')
    window.addEventListener('verdea-added', onAdd)
    return () => window.removeEventListener('verdea-added', onAdd)
  }, [show])

  function submit(event: FormEvent) {
    event.preventDefault()
    const query = draft.trim()
    if (onCatalog) route.set({ q: query || null })
    else navigate(catalogPath(route.layoutId, { q: query || undefined }))
    setSeeking(false)
  }

  return (
    <div className={styles.root} data-embed={route.embed || undefined} data-view={view}>
      <header className={styles.header}>
        {seeking ? (
          <form role="search" className={styles.seek} onSubmit={submit}>
            <label className="srOnly" htmlFor="verdea-q">Buscar produtos</label>
            <input id="verdea-q" autoFocus value={draft} placeholder="Buscar" onChange={(event) => {
              const value = event.target.value
              setDraft(value)
              if (onCatalog) route.set({ q: value.trim() || null })
            }} />
            <button type="button" aria-label="Fechar busca" onClick={() => setSeeking(false)}><X strokeWidth={1.4} /></button>
          </form>
        ) : (
          <>
            <button type="button" className={styles.word} onClick={() => setMenu(true)}>Menu</button>
            <Link to={homePath(route.layoutId)} className={styles.logo}>verdea</Link>
            <div className={styles.tools}>
              <button type="button" aria-label="Buscar" onClick={() => setSeeking(true)}><Search strokeWidth={1.4} /></button>
              <Link to={cartPath(route.layoutId)} aria-label={`Sacola, ${count} itens`}>
                <ShoppingBag strokeWidth={1.4} />
                {count > 0 && <span>{count}</span>}
              </Link>
            </div>
          </>
        )}
        <nav className={styles.desktopNav} aria-label="Categorias">
          {categories.map((category) => (
            <Link key={category.id} to={catalogPath(route.layoutId, { cat: category.id })}>{category.label}</Link>
          ))}
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>verdea</p>
        <small>{demoNote}</small>
        <div>
          <Link to={proposalPath(route.layoutId)}>Esta proposta</Link>
          <Link to="/">Apresentação</Link>
        </div>
      </footer>
      <nav className={styles.tabbar} aria-label="Navegação da loja">
        <Link to={homePath(route.layoutId)} aria-current={pathname === homePath(route.layoutId) ? 'page' : undefined}>Loja</Link>
        <Link to={catalogPath(route.layoutId)} aria-current={pathname.includes('/catalogo') ? 'page' : undefined}>Catálogo</Link>
        <Link to={cartPath(route.layoutId)} aria-current={pathname.includes('/sacola') ? 'page' : undefined}>Sacola</Link>
      </nav>
      {menu && (
        <div className={styles.menu} role="dialog" aria-label="Menu">
          <button type="button" onClick={() => setMenu(false)} aria-label="Fechar">Fechar</button>
          {categories.map((category) => (
            <Link key={category.id} to={catalogPath(route.layoutId, { cat: category.id })} onClick={() => setMenu(false)}>
              <small>{category.line}</small>
              {category.label}
            </Link>
          ))}
          <Link to="/" onClick={() => setMenu(false)}>Apresentação</Link>
        </div>
      )}
      {message && <p className={styles.toast} role="status">{message}</p>}
    </div>
  )
}

function Home() {
  const { layoutId } = useShopRoute()
  const edit = products.filter((product) => product.featured).slice(0, 4)
  const launches = products.filter((product) => product.launch)
  return (
    <>
      <section className={styles.intro}>
        <p>Cosmética de rotina</p>
        <h1>Menos ruído. Mais pele.</h1>
        <span>Fórmulas leves, fotografadas em luz natural. Uma casa silenciosa para o cuidado diário.</span>
      </section>
      <figure className={styles.banner}>
        <img src={asset('lifestyle/verdea-hero.jpg')} alt="" />
        <figcaption>Rotina da manhã · sérum, bruma e véu</figcaption>
      </figure>
      <div className={styles.rail}>
        {categories.map((category) => (
          <Link key={category.id} to={catalogPath(layoutId, { cat: category.id })}>{category.label}</Link>
        ))}
      </div>
      <section className={styles.edit}>
        <h2>Peças que abrem a casa.</h2>
        <div>
          {edit.map((product) => (
            <Link key={product.id} to={productPath(layoutId, product.id)}>
              <img src={asset(product.image)} alt={product.name} />
              <strong>{product.name}</strong>
              <PriceTag product={product} className={styles.price} />
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.quiet}>
        <img src={asset('lifestyle/verdea-still.jpg')} alt="" />
        <div>
          <h2>Chegou em silêncio.</h2>
          <ul>
            {launches.map((product) => (
              <li key={product.id}><Link to={productPath(layoutId, product.id)}>{product.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <ol className={styles.notes}>
        <li><span>01</span>Envio ilustrativo, sem pressa de vitrine.</li>
        <li><span>02</span>Troca demonstrativa, escrita para a apresentação.</li>
        <li><span>03</span>Nenhuma cobrança. Os dados ficam neste aparelho.</li>
      </ol>
    </>
  )
}

function Catalog() {
  const route = useShopRoute()
  return (
    <div className={styles.catalog}>
      <aside>
        <h1>Catálogo</h1>
        <p>{route.list.length} peças</p>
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
      </aside>
      {route.list.length === 0 ? (
        <div className={styles.empty}>
          <p>Nada encontrado.</p>
          <button type="button" onClick={() => route.set({ q: null, cat: null, oferta: null })}>Limpar</button>
        </div>
      ) : (
        <ul className={styles.list}>
          {route.list.map((product) => (
            <li key={product.id}>
              <Link to={productPath(route.layoutId, product.id)}>
                <img src={asset(product.image)} alt={product.name} />
                <span>
                  <small>{categoryLabel(product.category)}</small>
                  <strong>{product.name}</strong>
                  <em>{product.description}</em>
                  <PriceTag product={product} className={styles.price} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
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
    return <div className={styles.empty}><h1>Peça ausente.</h1><Link to={catalogPath(layoutId)}>Catálogo</Link></div>
  }
  return (
    <article className={styles.product}>
      <figure>
        <img src={asset(product.gallery[photo] ?? product.image)} alt={product.name} />
        {product.gallery.length > 1 && (
          <div>
            {product.gallery.map((src, index) => (
              <button key={src} type="button" data-active={photo === index} onClick={() => setPhoto(index)} aria-label={`Foto ${index + 1}`}>
                <img src={asset(src)} alt="" />
              </button>
            ))}
          </div>
        )}
      </figure>
      <div>
        <p>{categoryLabel(product.category)}</p>
        <h1>{product.name}</h1>
        <Stars rating={product.rating} className={styles.stars} />
        <span>{product.rating.toFixed(1)} · {product.reviews} notas ilustrativas</span>
        <PriceTag product={product} className={styles.price} />
        <p className={styles.story}>{product.story}</p>
        <dl>
          <div><dt>Acabamento</dt><dd>{product.finish}</dd></div>
          <div><dt>Conteúdo</dt><dd>{product.size}</dd></div>
          <div><dt>Envio</dt><dd>3 a 7 dias úteis, ilustrativo</dd></div>
        </dl>
        <div className={styles.buybar}>
          <Quantity value={qty} onChange={setQty} className={styles.qty} />
          <button type="button" onClick={() => { cart.add(layoutId, product.id, qty); window.dispatchEvent(new Event('verdea-added')) }}>
            Colocar na sacola
          </button>
        </div>
        <small>Demonstração. Nada será cobrado ou enviado.</small>
        <ul className={styles.related}>
          {related.map((item) => (
            <li key={item.id}><Link to={productPath(layoutId, item.id)}>{item.name}</Link></li>
          ))}
        </ul>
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
    return <div className={styles.empty}><h1>Sacola vazia.</h1><Link to={catalogPath(layoutId)}>Continuar na casa</Link></div>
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
        <Link to={homePath(layoutId)}>Continuar</Link>
        <small>{demoNote}</small>
      </aside>
      <DemoCheckout open={open} variant="quiet" count={cart.count(layoutId)} total={total} code={code} onClose={() => { setOpen(false); setCode(null) }} onConfirm={() => { setCode(orderCode()); cart.clear(layoutId) }} />
    </div>
  )
}
