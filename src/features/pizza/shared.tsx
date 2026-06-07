import type { Topping } from '../../shared/types'
import { formatPrice, TogglePill } from '../../shared/ui'

// Presentational topping selector, reused for BOTH a line's own toppings and the
// global "on every pizza" toppings. It's dumb: it renders pills and reports clicks.
export function ToppingPicker({
  toppings,
  isActive,
  onToggle,
}: {
  toppings: Topping[]
  isActive: (toppingId: string) => boolean
  onToggle: (topping: Topping) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {toppings.map((t) => (
        <TogglePill key={t.id} active={isActive(t.id)} onClick={() => onToggle(t)}>
          {t.name} +{formatPrice(t.price)}
        </TogglePill>
      ))}
    </div>
  )
}
