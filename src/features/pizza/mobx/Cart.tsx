import { observer } from 'mobx-react-lite'
import { Button, EmptyState, Price } from '../../../shared/ui'
import { CartLine } from './CartLine'
import { useCartStore } from './CartStoreContext'

export const Cart = observer(function Cart() {
  const store = useCartStore()
  if (store.lines.length === 0) return <EmptyState>Your cart is empty — add a pizza!</EmptyState>

  return (
    <div className="space-y-3">
      {store.lines.map((line) => (
        <CartLine key={line.id} line={line} />
      ))}
      <div className="flex items-center justify-between border-t border-stone-200 pt-3">
        <span className="text-sm text-stone-500">{store.itemCount} pizza(s)</span>
        <div className="flex items-center gap-4">
          <Price amount={store.total} className="text-lg font-bold" />
          <Button variant="ghost" onClick={() => store.clear()}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  )
})
