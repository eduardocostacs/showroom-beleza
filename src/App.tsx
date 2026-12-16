import { Navigate, Route, HashRouter, Routes } from 'react-router-dom'
import { CartProvider } from './cart/CartContext'
import { Studio } from './mockups/Studio'
import { PresentationHome } from './presentation/Home'
import { ProposalPage } from './presentation/Proposal'
import { ShopSwitch } from './shop/ShopSwitch'

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<PresentationHome />} />
          <Route path="/proposta/:layoutId" element={<ProposalPage />} />
          <Route path="/loja/:layoutId" element={<ShopSwitch view="home" />} />
          <Route path="/loja/:layoutId/catalogo" element={<ShopSwitch view="catalog" />} />
          <Route path="/loja/:layoutId/produto/:productId" element={<ShopSwitch view="product" />} />
          <Route path="/loja/:layoutId/sacola" element={<ShopSwitch view="cart" />} />
          <Route path="/estudio/:layoutId/:shot" element={<Studio />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </CartProvider>
  )
}
