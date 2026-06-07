import { lineSubtotal } from '../../../shared/pricing'
import type { CartLine as CartLineType } from '../../../shared/types'
import { Price, QuantityStepper } from '../../../shared/ui'
import { HalfEditor } from './HalfEditor'
import { useCartStore } from './store'

export function CartLine({ line }: { line: CartLineType }) {
  const increment = useCartStore((s) => s.increment)
  const decrement = useCartStore((s) => s.decrement)
  const removeLine = useCartStore((s) => s.removeLine)
  const globalToppings = useCartStore((s) => s.globalToppings)

  return (
    <div className="rounded-lg border border-stone-200 p-3">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{line.pizza.name}</p>
        <button onClick={() => removeLine(line.id)} className="text-xs text-red-500 hover:underline">
          Remove
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <QuantityStepper
          value={line.quantity}
          onIncrement={() => increment(line.id)}
          onDecrement={() => decrement(line.id)}
        />
        <Price amount={lineSubtotal(line, globalToppings)} className="font-semibold" />
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <HalfEditor lineId={line.id} side="left" half={line.halves.left} />
        <HalfEditor lineId={line.id} side="right" half={line.halves.right} />
      </div>
    </div>
  )
}
