import { Card } from '../../../shared/ui'
import { Cart } from './Cart'
import { CartStoreProvider } from './CartStoreContext'
import { GlobalToppings } from './GlobalToppings'
import { MenuPanel } from './MenuPanel'

export default function PizzaMobx() {
  return (
    <CartStoreProvider>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Menu" subtitle="MobX nested stores via Context">
          <MenuPanel />
          <div className="mt-3">
            <GlobalToppings />
          </div>
        </Card>
        <Card title="Your order" subtitle="Mutate in place; computeds recompute">
          <Cart />
        </Card>
      </div>
    </CartStoreProvider>
  )
}
