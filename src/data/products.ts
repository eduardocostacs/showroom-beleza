export type CategoryId =
  | 'maquiagem'
  | 'skincare'
  | 'perfumes'
  | 'cabelo'
  | 'corpo'
  | 'acessorios'

export interface Product {
  id: string
  name: string
  description: string
  story: string
  category: CategoryId
  price: number
  promoPrice?: number
  image: string
  gallery: string[]
  rating: number
  reviews: number
  featured?: boolean
  launch?: boolean
  finish: string
  size: string
}

export const categories: { id: CategoryId; label: string; line: string }[] = [
  { id: 'maquiagem', label: 'Maquiagem', line: 'Cor e acabamento' },
  { id: 'skincare', label: 'Skincare', line: 'Rotina da pele' },
  { id: 'perfumes', label: 'Perfumes', line: 'Assinatura' },
  { id: 'cabelo', label: 'Cabelo', line: 'Brilho e cuidado' },
  { id: 'corpo', label: 'Corpo e banho', line: 'Pele do corpo' },
  { id: 'acessorios', label: 'Acessórios', line: 'Gestos da rotina' },
]

export const categoryCover: Record<CategoryId, string> = {
  maquiagem: 'catalog/paleta-aurora.jpg',
  skincare: 'catalog/serum-luz.jpg',
  perfumes: 'catalog/eau-jardim.jpg',
  cabelo: 'catalog/oleo-seda.jpg',
  corpo: 'catalog/creme-manteiga.jpg',
  acessorios: 'catalog/pincel-atelie.jpg',
}

export const products: Product[] = [
  {
    id: 'blush-cetim',
    name: 'Blush Cetim Rosé',
    description: 'Cor cremosa de acabamento luminoso para o centro do rosto.',
    story:
      'A textura desliza sem marcar e constrói do véu ao tom. Um rosa queimado, pensado para a luz do dia e para a fotografia de perto.',
    category: 'maquiagem',
    price: 8990,
    promoPrice: 7200,
    image: 'catalog/blush-cetim.jpg',
    gallery: ['catalog/blush-cetim.jpg', 'catalog/blush-cetim-2.jpg'],
    rating: 4.8,
    reviews: 126,
    featured: true,
    finish: 'Acetinado',
    size: '8 g',
  },
  {
    id: 'batom-veu',
    name: 'Batom Véu Nude',
    description: 'Nude rosado com conforto de bálsamo e cobertura construível.',
    story:
      'O acabamento fica entre o seco e o espelhado. Uma cor que acompanha a boca sem redesenhar o rosto.',
    category: 'maquiagem',
    price: 6400,
    image: 'catalog/batom-veu.jpg',
    gallery: ['catalog/batom-veu.jpg'],
    rating: 4.7,
    reviews: 203,
    launch: true,
    finish: 'Acetinado',
    size: '3,6 g',
  },
  {
    id: 'paleta-aurora',
    name: 'Paleta Aurora Suave',
    description: 'Seis tons entre malva, champagne e taupe, fáceis de esfumar.',
    story:
      'Sombras finas para um olhar aceso sem contraste duro. A paleta cabe na rotina curta: duas cores bastam.',
    category: 'maquiagem',
    price: 15900,
    promoPrice: 12900,
    image: 'catalog/paleta-aurora.jpg',
    gallery: ['catalog/paleta-aurora.jpg'],
    rating: 4.9,
    reviews: 88,
    featured: true,
    finish: 'Cremoso e perolado',
    size: '6 × 1,4 g',
  },
  {
    id: 'mascara-bruma',
    name: 'Máscara Bruma',
    description: 'Alonga com um pente fino e não deixa o olhar pesado.',
    story:
      'A fórmula sai com água morna, no gesto de uma rotina curta. Volume contido, separação visível.',
    category: 'maquiagem',
    price: 7900,
    image: 'catalog/mascara-bruma.jpg',
    gallery: ['catalog/mascara-bruma.jpg'],
    rating: 4.6,
    reviews: 154,
    finish: 'Fosco suave',
    size: '8 ml',
  },
  {
    id: 'serum-luz',
    name: 'Sérum Luz',
    description: 'Textura aquosa com vitamina C para a manhã, antes do hidratante.',
    story:
      'Deixa a pele luminosa e preparada para o véu solar. Algumas gotas no rosto ainda úmido, sem filme pegajoso.',
    category: 'skincare',
    price: 14200,
    promoPrice: 11800,
    image: 'catalog/serum-luz.jpg',
    gallery: ['catalog/serum-luz.jpg', 'catalog/serum-luz-2.jpg'],
    rating: 4.9,
    reviews: 312,
    featured: true,
    launch: true,
    finish: 'Aquoso',
    size: '30 ml',
  },
  {
    id: 'creme-nuvem',
    name: 'Creme Nuvem',
    description: 'Hidratante facial de toque leve, com sensação de água batida.',
    story:
      'Absorve rápido e aceita maquiagem por cima. Um conforto diário para quem não gosta de camada.',
    category: 'skincare',
    price: 11800,
    image: 'catalog/creme-nuvem.jpg',
    gallery: ['catalog/creme-nuvem.jpg', 'catalog/creme-nuvem-2.jpg'],
    rating: 4.8,
    reviews: 267,
    featured: true,
    finish: 'Leve',
    size: '50 ml',
  },
  {
    id: 'oleo-perola',
    name: 'Óleo Facial Pérola',
    description: 'Duas gotas para selar a noite, sem filme grosso.',
    story:
      'Nutre e devolve maciez à pele que pede conforto. O toque é seco em poucos minutos.',
    category: 'skincare',
    price: 13600,
    image: 'catalog/oleo-perola.jpg',
    gallery: ['catalog/oleo-perola.jpg'],
    rating: 4.7,
    reviews: 141,
    finish: 'Óleo seco',
    size: '30 ml',
  },
  {
    id: 'bruma-facial',
    name: 'Bruma Facial Clara',
    description: 'Névoa fina para refrescar o rosto ao longo do dia.',
    story:
      'Pode ir sobre a maquiagem, a uma distância de um palmo. Perfume curto, quase de água.',
    category: 'skincare',
    price: 7800,
    promoPrice: 6600,
    image: 'catalog/bruma-facial.jpg',
    gallery: ['catalog/bruma-facial.jpg'],
    rating: 4.5,
    reviews: 98,
    finish: 'Névoa',
    size: '80 ml',
  },
  {
    id: 'eau-jardim',
    name: 'Eau de Parfum Jardim',
    description: 'Floral claro, com saída verde e fundo macio.',
    story:
      'Uma assinatura de dia, próxima da pele. Não ocupa a sala: fica no pulso e no colo do casaco.',
    category: 'perfumes',
    price: 24800,
    image: 'catalog/eau-jardim.jpg',
    gallery: ['catalog/eau-jardim.jpg', 'catalog/eau-jardim-2.jpg'],
    rating: 4.9,
    reviews: 176,
    featured: true,
    finish: 'Eau de parfum',
    size: '50 ml',
  },
  {
    id: 'eau-ambar',
    name: 'Eau de Parfum Âmbar',
    description: 'Oriental discreto: resina, baunilha suave e madeira clara.',
    story:
      'Permanece sem pesar. Um calor de fim de tarde, mais pele do que projeção.',
    category: 'perfumes',
    price: 26800,
    promoPrice: 21400,
    image: 'catalog/eau-ambar.jpg',
    gallery: ['catalog/eau-ambar.jpg'],
    rating: 4.8,
    reviews: 93,
    launch: true,
    finish: 'Eau de parfum',
    size: '50 ml',
  },
  {
    id: 'oleo-seda',
    name: 'Óleo Capilar Seda',
    description: 'Algumas gotas nas pontas, antes ou depois do secador.',
    story:
      'Dá brilho e reduz o aspecto áspero sem pesar a raiz. O perfume seca junto com o cabelo.',
    category: 'cabelo',
    price: 9600,
    image: 'catalog/oleo-seda.jpg',
    gallery: ['catalog/oleo-seda.jpg'],
    rating: 4.7,
    reviews: 188,
    featured: true,
    finish: 'Óleo leve',
    size: '50 ml',
  },
  {
    id: 'shampoo-bruma',
    name: 'Shampoo Bruma Suave',
    description: 'Limpeza gentil para uso frequente, com espuma baixa.',
    story:
      'Perfume curto e couro cabeludo confortável. Feito para quem lava o cabelo quase todo dia.',
    category: 'cabelo',
    price: 7200,
    promoPrice: 5900,
    image: 'catalog/shampoo-bruma.jpg',
    gallery: ['catalog/shampoo-bruma.jpg'],
    rating: 4.6,
    reviews: 142,
    finish: 'Espuma baixa',
    size: '250 ml',
  },
  {
    id: 'splash-algodao',
    name: 'Body Splash Algodão',
    description: 'Água perfumada para o corpo, leve o bastante para reaplicar.',
    story:
      'Notas limpas de algodão e flor branca. Uma camada de frescor depois do banho, sem competir com o perfume.',
    category: 'corpo',
    price: 6800,
    image: 'catalog/splash-algodao.jpg',
    gallery: ['catalog/splash-algodao.jpg'],
    rating: 4.5,
    reviews: 121,
    launch: true,
    finish: 'Splash',
    size: '200 ml',
  },
  {
    id: 'creme-manteiga',
    name: 'Creme Corporal Manteiga',
    description: 'Manteiga derretida na pele ainda úmida.',
    story:
      'Restaura o toque macio dos braços e das pernas. Absorve sem deixar o halo branco da pressa.',
    category: 'corpo',
    price: 8400,
    promoPrice: 6900,
    image: 'catalog/creme-manteiga.jpg',
    gallery: ['catalog/creme-manteiga.jpg'],
    rating: 4.8,
    reviews: 205,
    featured: true,
    finish: 'Rico e seco ao toque',
    size: '200 ml',
  },
  {
    id: 'pincel-atelie',
    name: 'Pincel Duo Ateliê',
    description: 'Duas pontas: uma para blush, outra para iluminar.',
    story:
      'Cerdas macias e cabo curto, fácil de levar. O par cobre o gesto inteiro da maquiagem de pele.',
    category: 'acessorios',
    price: 11200,
    image: 'catalog/pincel-atelie.jpg',
    gallery: ['catalog/pincel-atelie.jpg'],
    rating: 4.7,
    reviews: 77,
    finish: 'Cerdas sintéticas',
    size: '2 peças',
  },
  {
    id: 'espelho-luar',
    name: 'Espelho Compacto Luar',
    description: 'Espelho de aumento discreto, em estojo fosco.',
    story:
      'Cabe na palma e na bolsa pequena. A luz do dia basta: o aumento é suave, sem distorcer.',
    category: 'acessorios',
    price: 5800,
    promoPrice: 4600,
    image: 'catalog/espelho-luar.jpg',
    gallery: ['catalog/espelho-luar.jpg'],
    rating: 4.4,
    reviews: 64,
    finish: 'Metal fosco',
    size: '7 cm',
  },
  {
    id: 'filtro-veu',
    name: 'Protetor Véu Solar',
    description: 'FPS 50 de toque seco, sem véu branco marcado.',
    story:
      'Fecha a rotina da manhã por baixo da maquiagem. Uma camada fina, espalhada com as mãos.',
    category: 'skincare',
    price: 9800,
    image: 'catalog/filtro-veu.jpg',
    gallery: ['catalog/filtro-veu.jpg'],
    rating: 4.8,
    reviews: 340,
    featured: true,
    finish: 'Toque seco',
    size: '40 ml',
  },
  {
    id: 'esmalte-petala',
    name: 'Esmalte Pétala',
    description: 'Rosa queimado de cobertura uniforme em duas demãos.',
    story:
      'Brilho calmo, cor de pétala madura. Uma unha curta fica vestida sem chamar o gesto inteiro.',
    category: 'maquiagem',
    price: 2800,
    promoPrice: 2200,
    image: 'catalog/esmalte-petala.jpg',
    gallery: ['catalog/esmalte-petala.jpg'],
    rating: 4.6,
    reviews: 119,
    finish: 'Cremoso',
    size: '9 ml',
  },
]

export function categoryLabel(id: CategoryId) {
  return categories.find((category) => category.id === id)?.label ?? id
}

export function getProduct(id: string) {
  return products.find((product) => product.id === id)
}

export function salePrice(product: Product) {
  return product.promoPrice ?? product.price
}

export function discountOf(product: Product) {
  if (!product.promoPrice) return 0
  return Math.round((1 - product.promoPrice / product.price) * 100)
}
