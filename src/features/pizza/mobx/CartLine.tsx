import { observer } from 'mobx-react-lite'
import { Price, QuantityStepper } from '../../../shared/ui'
import type { CartLineModel } from './CartStore'
import { useCartStore } from './CartStoreContext'
import { HalfEditor } from './HalfEditor'

export const CartLine = observer(function CartLine({ line }: { line: CartLineModel }) {
  const store = useCartStore()

  return (
    <div className="rounded-lg border border-stone-200 p-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{line.pizza.name}</p>
        <button onClick={() => store.removeLine(line.id)} className="text-xs text-red-500 hover:underline">
          Remove
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <QuantityStepper value={line.quantity} onIncrement={() => line.increment()} onDecrement={() => line.decrement()} />
        <Price amount={store.subtotalFor(line)} className="font-semibold" />
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <HalfEditor side="left" half={line.halves.left} />
        <HalfEditor side="right" half={line.halves.right} />
      </div>
    </div>
  )
})
