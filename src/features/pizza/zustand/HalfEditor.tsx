import { SAUCE_OPTIONS } from '../../../shared/cart'
import { useToppingsQuery } from '../../../shared/query'
import type { HalfConfig, HalfId, SauceLevel } from '../../../shared/types'
import { SelectField, TogglePill } from '../../../shared/ui'
import { ToppingPicker } from '../shared'
import { useCartStore } from './store'

// No Context — the half DATA is a prop, the deep-update actions are selected
// straight from the store hook.
export function HalfEditor({ lineId, side, half }: { lineId: string; side: HalfId; half: HalfConfig }) {
  const toggleHalfTopping = useCartStore((s) => s.toggleHalfTopping)
  const toggleExtra = useCartStore((s) => s.toggleExtra)
  const setSauce = useCartStore((s) => s.setSauce)
  const { data: toppings = [] } = useToppingsQuery() // topping catalogue is server data
  const isActive = (id: string) => half.toppings.some((t) => t.toppingId === id)

  return (
    <div className="rounded-lg bg-stone-50 p-3">
      <p className="mb-2 text-xs font-bold tracking-wide text-stone-600 uppercase">{side} half</p>
      <SelectField
        label="Sauce"
        value={half.sauce.level}
        onChange={(v) => setSauce(lineId, side, v as SauceLevel)}
        options={SAUCE_OPTIONS}
      />
      <div className="mt-2">
        <ToppingPicker toppings={toppings} isActive={isActive} onToggle={(t) => toggleHalfTopping(lineId, side, t)} />
      </div>
      {half.toppings.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {half.toppings.map((t) => (
            <TogglePill key={t.toppingId} active={t.extra} onClick={() => toggleExtra(lineId, side, t.toppingId)}>
              {t.name} ×2
            </TogglePill>
          ))}
        </div>
      )}
    </div>
  )
}
