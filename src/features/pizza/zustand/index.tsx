import { Card } from '../../../shared/ui'
import { Cart } from './Cart'
import { GlobalToppings } from './GlobalToppings'
import { MenuPanel } from './MenuPanel'

export default function PizzaZustand() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Menu" subtitle="Zustand + Immer middleware">
        <MenuPanel />
        <div className="mt-3">
          <GlobalToppings />
        </div>
      </Card>
      <Card title="Your order" subtitle="Mutate a draft; no Provider">
        <Cart />
      </Card>
    </div>
  )
}
