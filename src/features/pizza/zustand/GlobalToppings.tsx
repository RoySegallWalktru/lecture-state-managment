import { useToppingsQuery } from '../../../shared/query'
import { ToppingPicker } from '../shared'
import { useCartStore } from './store'

export function GlobalToppings() {
  const globalToppings = useCartStore((s) => s.globalToppings)
  const toggleGlobalTopping = useCartStore((s) => s.toggleGlobalTopping)
  const isActive = (id: string) => globalToppings.some((t) => t.toppingId === id)
  const { data: toppings = [] } = useToppingsQuery() // topping catalogue is server data

  return (
    <div className="rounded-lg bg-cheese/10 p-3 ring-1 ring-cheese/40">
      <p className="mb-2 text-sm font-semibold text-stone-700">On every pizza 🍕</p>
      <ToppingPicker toppings={toppings} isActive={isActive} onToggle={toggleGlobalTopping} />
    </div>
  )
}
