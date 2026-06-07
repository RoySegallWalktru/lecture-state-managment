import { SAUCE_OPTIONS } from '../../../shared/cart'
import { useToppingsQuery } from '../../../shared/query'
import type { HalfConfig, HalfId, SauceLevel } from '../../../shared/types'
import { SelectField, TogglePill } from '../../../shared/ui'
import { ToppingPicker } from '../shared'
import { useCart } from './CartContext'

// Edits one half. The half DATA arrives as a prop; the deep-update ACTIONS come
// from Context. Each action targets a leaf several levels down in the tree.
export function HalfEditor({ lineId, side, half }: { lineId: string; side: HalfId; half: HalfConfig }) {
  const { toggleHalfTopping, toggleExtra, setSauce } = useCart()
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
