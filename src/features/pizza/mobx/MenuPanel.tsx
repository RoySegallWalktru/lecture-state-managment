import { useMenuQuery } from '../../../shared/query'
import { Button, Price, Spinner } from '../../../shared/ui'
import { useCartStore } from './CartStoreContext'

// No `observer` here — this component only dispatches (addPizza). The pizza list is
// server data, so it comes from TanStack Query (shared cache), not the cart store.
export function MenuPanel() {
  const store = useCartStore()
  const { data: menu = [], isPending } = useMenuQuery()
  if (isPending) return <Spinner label="Loading menu…" />
  return (
    <div className="space-y-2">
      {menu.map((pizza) => (
        <div key={pizza.id} className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 p-3">
          <div className="min-w-0">
            <p className="font-semibold">{pizza.name}</p>
            <p className="truncate text-xs text-stone-500">{pizza.description}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Price amount={pizza.basePrice} className="text-sm text-stone-600" />
            <Button onClick={() => store.addPizza(pizza)}>Add</Button>
          </div>
        </div>
      ))}
    </div>
  )
}
