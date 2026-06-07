import { observer } from 'mobx-react-lite'
import { useToppingsQuery } from '../../../shared/query'
import { ToppingPicker } from '../shared'
import { useCartStore } from './CartStoreContext'

// `observer` because it reads `store.globalToppings` (via isGlobalActive). The
// topping catalogue itself is server data, fetched through TanStack Query.
export const GlobalToppings = observer(function GlobalToppings() {
  const store = useCartStore()
  const { data: toppings = [] } = useToppingsQuery()
  return (
    <div className="rounded-lg bg-cheese/10 p-3 ring-1 ring-cheese/40">
      <p className="mb-2 text-sm font-semibold text-stone-700">On every pizza 🍕</p>
      <ToppingPicker
        toppings={toppings}
        isActive={(id) => store.isGlobalActive(id)}
        onToggle={(t) => store.toggleGlobalTopping(t)}
      />
    </div>
  )
})
