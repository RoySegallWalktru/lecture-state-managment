import type { OrderForm } from '../../shared/types'
import { Button } from '../../shared/ui'

// Bits shared by all three form implementations. These are presentational /
// constant — the state mechanism (hooks / mobx / zustand) lives in each subfolder.

export const DELIVERY_OPTIONS = [
  { value: 'asap', label: 'As soon as possible' },
  { value: 'lunch', label: 'Lunch (12–2pm)' },
  { value: 'dinner', label: 'Dinner (6–8pm)' },
]

function deliveryLabel(value: OrderForm['deliveryTime']): string {
  return DELIVERY_OPTIONS.find((o) => o.value === value)?.label ?? value
}

/** Success screen shown after a valid submit. Pure: it just renders the values. */
export function SubmittedCard({ values, onReset }: { values: OrderForm; onReset: () => void }) {
  return (
    <div className="rounded-xl bg-basil/10 p-5 ring-1 ring-basil/30">
      <h3 className="text-base font-bold text-basil">Order received! 🍕</h3>
      <dl className="mt-3 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1 text-sm text-stone-700">
        <dt className="font-medium text-stone-500">Name</dt>
        <dd>{values.name}</dd>
        <dt className="font-medium text-stone-500">Email</dt>
        <dd>{values.email}</dd>
        <dt className="font-medium text-stone-500">Phone</dt>
        <dd>{values.phone}</dd>
        <dt className="font-medium text-stone-500">Address</dt>
        <dd>{values.address}</dd>
        <dt className="font-medium text-stone-500">When</dt>
        <dd>{deliveryLabel(values.deliveryTime)}</dd>
        {values.notes && (
          <>
            <dt className="font-medium text-stone-500">Notes</dt>
            <dd>{values.notes}</dd>
          </>
        )}
      </dl>
      <Button variant="ghost" className="mt-4" onClick={onReset}>
        Place another order
      </Button>
    </div>
  )
}
