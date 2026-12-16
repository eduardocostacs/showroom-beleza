export interface Swatch {
  name: string
  hex: string
}

export interface Proposal {
  id: string
  layout: string
  tone: string
  brand: string
  concept: string
  summary: string
  palette: Swatch[]
}

export const proposals: Proposal[] = [
  {
    id: '1',
    layout: 'Layout 1',
    tone: 'Rosa / Pink',
    brand: 'Aurélia',
    concept: 'Feminino, delicado, sofisticado e contemporâneo.',
    summary:
      'Uma maison editorial. Tipografia serifada, banners em luz rosada e vitrines em retrato, no tom de uma marca de beleza que fala baixo.',
    palette: [
      { name: 'Rosa-claro', hex: '#F4D5D8' },
      { name: 'Pink suave', hex: '#E7A0AE' },
      { name: 'Nude', hex: '#E7D3C6' },
      { name: 'Branco quente', hex: '#FBF7F4' },
      { name: 'Rosado profundo', hex: '#6E3A46' },
    ],
  },
  {
    id: '2',
    layout: 'Layout 2',
    tone: 'Vermelho / Coral',
    brand: 'Coralina',
    concept: 'Marcante, vibrante, comercial e sofisticado.',
    summary:
      'Uma loja que anuncia. Banners de oferta, hierarquia direta e um coral contido — presença de vitrine, sem vermelho agressivo.',
    palette: [
      { name: 'Vermelho suave', hex: '#C4544A' },
      { name: 'Coral', hex: '#E28B78' },
      { name: 'Rosé', hex: '#F0C9C2' },
      { name: 'Creme', hex: '#FBF6F0' },
      { name: 'Tinta', hex: '#3A2424' },
    ],
  },
  {
    id: '3',
    layout: 'Layout 3',
    tone: 'Verde / Natural',
    brand: 'Verdea',
    concept: 'Natural, clean, minimalista e elegante.',
    summary:
      'Muito espaço e pouca moldura. Fotografia em luz de janela e uma tipografia que respira, como uma casa de cuidado botânico.',
    palette: [
      { name: 'Verde-sálvia', hex: '#8C9A86' },
      { name: 'Oliva claro', hex: '#5E6B52' },
      { name: 'Bege', hex: '#E6E0D4' },
      { name: 'Branco', hex: '#F7F6F2' },
      { name: 'Terra', hex: '#8A7968' },
    ],
  },
  {
    id: '4',
    layout: 'Layout 4',
    tone: 'Amarelo / Dourado',
    brand: 'Soléa',
    concept: 'Solar, acolhedor, alegre e sofisticado.',
    summary:
      'Luz de fim de tarde. Composição assimétrica, cantos macios e um dourado discreto sobre creme — alegre, sem excesso de amarelo.',
    palette: [
      { name: 'Amarelo-manteiga', hex: '#F3E3B3' },
      { name: 'Dourado', hex: '#C4A574' },
      { name: 'Areia', hex: '#E7D7C1' },
      { name: 'Creme', hex: '#FBF6EC' },
      { name: 'Branco quente', hex: '#FFFDF8' },
    ],
  },
]

export const compositions = [
  { file: '01-mobile-home.jpg', title: 'Início', note: 'Tela cheia no celular' },
  { file: '02-mobile-catalog.jpg', title: 'Catálogo', note: 'Tela cheia no celular' },
  { file: '03-mobile-product.jpg', title: 'Produto', note: 'Tela cheia no celular' },
  { file: '04-iphone-home.jpg', title: 'Início no iPhone', note: 'Mockup' },
  { file: '05-iphone-catalog.jpg', title: 'Catálogo no iPhone', note: 'Mockup' },
  { file: '06-notebook-home.jpg', title: 'Loja no notebook', note: 'Mockup' },
] as const

export function getProposal(id: string | undefined) {
  return proposals.find((proposal) => proposal.id === id)
}

export function neighborId(id: string, direction: -1 | 1) {
  const index = proposals.findIndex((proposal) => proposal.id === id)
  if (index < 0) return proposals[0].id
  return proposals[(index + direction + proposals.length) % proposals.length].id
}
