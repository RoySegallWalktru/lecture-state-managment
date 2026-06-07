import { observer } from 'mobx-react-lite'
import { SAUCE_OPTIONS } from '../../../shared/cart'
import { useToppingsQuery } from '../../../shared/query'
import type { HalfId, SauceLevel } from '../../../shared/types'
import { SelectField, TogglePill } from '../../../shared/ui'
import { ToppingPicker } from '../shared'
import type { HalfModel } from './CartStore'

// Receives the observable HalfModel and mutates it DIRECTLY — no lineId threading,
// no action plumbing. `half.toggleExtra(id)` reaches the deepest leaf in one call.
// The topping catalogue is server data, fetched through TanStack Query.
export const HalfEditor = observer(function HalfEditor({ side, half }: { side: HalfId; half: HalfModel }) {
  const { data: toppings = [] } = useToppingsQuery()
  return (
    <div className="rounded-lg bg-stone-50 p-3">
      <p className="mb-2 text-xs font-bold tracking-wide text-stone-600 uppercase">{side} half</p>
      <SelectField
        label="Sauce"
        value={half.sauce.level}
        onChange={(v) => half.setSauce(v as SauceLevel)}
        options={SAUCE_OPTIONS}
      />
      <div className="mt-2">
        <ToppingPicker
          toppings={toppings}
          isActive={(id) => half.toppings.some((t) => t.toppingId === id)}
          onToggle={(t) => half.toggleTopping(t)}
        />
      </div>
      {half.toppings.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {half.toppings.map((t) => (
            <TogglePill key={t.toppingId} active={t.extra} onClick={() => half.toggleExtra(t.toppingId)}>
              {t.name} ×2
            </TogglePill>
          ))}
        </div>
      )}
    </div>
  )
})
