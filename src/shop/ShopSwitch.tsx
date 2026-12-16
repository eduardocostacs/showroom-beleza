import { Navigate } from 'react-router-dom'
import { Layout1Shop } from '../layouts/layout-1/Layout1'
import { Layout2Shop } from '../layouts/layout-2/Layout2'
import { Layout3Shop } from '../layouts/layout-3/Layout3'
import { Layout4Shop } from '../layouts/layout-4/Layout4'
import { getProposal } from '../data/proposals'
import type { ShopView } from './hooks'
import { useShopRoute } from './hooks'

const shops = {
  '1': Layout1Shop,
  '2': Layout2Shop,
  '3': Layout3Shop,
  '4': Layout4Shop,
}

export function ShopSwitch({ view }: { view: ShopView }) {
  const { layoutId } = useShopRoute()
  if (!getProposal(layoutId)) return <Navigate to="/" replace />
  const Shop = shops[layoutId as keyof typeof shops]
  return <Shop view={view} />
}
