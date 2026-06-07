import { useToppingsQuery } from '../../../shared/query'
import { ToppingPicker } from '../shared'
import { useCart } from './CartContext'

export function GlobalToppings() {
  const { isGlobalActive, toggleGlobalTopping } = useCart()
  const { data: toppings = [] } = useToppingsQuery() // topping catalogue is server data
  return (
    <div className="rounded-lg bg-cheese/10 p-3 ring-1 ring-cheese/40">
      <p className="mb-2 text-sm font-semibold text-stone-700">On every pizza 🍕</p>
      <ToppingPicker toppings={toppings} isActive={isGlobalActive} onToggle={toggleGlobalTopping} />
    </div>
  )
}
