import type { Pizza } from '../../shared/types'
import { Price } from '../../shared/ui'

// Presentational row shared by all three fetch implementations — it just renders
// a pizza. The interesting part (how the list gets loaded) lives in each subfolder.
export function MenuItemRow({ pizza }: { pizza: Pizza }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-stone-100 py-2 last:border-0">
      <div>
        <p className="font-semibold text-stone-800">{pizza.name}</p>
        <p className="text-xs text-stone-500">{pizza.description}</p>
      </div>
      <Price amount={pizza.basePrice} className="font-semibold text-stone-700" />
    </li>
  )
}
