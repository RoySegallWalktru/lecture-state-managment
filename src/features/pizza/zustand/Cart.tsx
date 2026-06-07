import { Button, EmptyState, Price } from '../../../shared/ui'
import { CartLine } from './CartLine'
import { selectItemCount, selectTotal, useCartStore } from './store'

export function Cart() {
  const lines = useCartStore((s) => s.lines)
  const total = useCartStore(selectTotal)
  const itemCount = useCartStore(selectItemCount)
  const clear = useCartStore((s) => s.clear)

  if (lines.length === 0) return <EmptyState>Your cart is empty — add a pizza!</EmptyState>

  return (
    <div className="space-y-3">
      {lines.map((line) => (
        <CartLine key={line.id} line={line} />
      ))}
      <div className="flex items-center justify-between border-t border-stone-200 pt-3">
        <span className="text-sm text-stone-500">{itemCount} pizza(s)</span>
        <div className="flex items-center gap-4">
          <Price amount={total} className="text-lg font-bold" />
          <Button variant="ghost" onClick={clear}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  )
}
