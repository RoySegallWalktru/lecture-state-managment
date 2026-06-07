import { Card } from '../../../shared/ui'
import { Cart } from './Cart'
import { CartProvider } from './CartContext'
import { GlobalToppings } from './GlobalToppings'
import { MenuPanel } from './MenuPanel'

export default function PizzaHooks() {
  return (
    <CartProvider>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Menu" subtitle="useReducer + Context">
          <MenuPanel />
          <div className="mt-3">
            <GlobalToppings />
          </div>
        </Card>
        <Card title="Your order" subtitle="Nested immutable updates, by hand">
          <Cart />
        </Card>
      </div>
    </CartProvider>
  )
}
