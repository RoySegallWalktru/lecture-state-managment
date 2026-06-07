import { useMenuQuery } from '../../../shared/query'
import { Button, Price, Spinner } from '../../../shared/ui'
import { useCart } from './CartContext'

// The pizza list is server data, so it arrives through TanStack Query (a shared
// cache, so all three pizza demos fetch it once). The cart store still owns only the
// user's selections — never the catalogue.
export function MenuPanel() {
  const { addPizza } = useCart()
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
            <Button onClick={() => addPizza(pizza)}>Add</Button>
          </div>
        </div>
      ))}
    </div>
  )
}
