import { useFormStatus } from 'react-dom'
import type { OrderForm, OrderFormField } from '../../../shared/types'
import { validateOrderForm } from '../../../shared/validation'
import { SelectField, TextArea, TextField } from '../../../shared/ui'
import { DELIVERY_OPTIONS } from '../shared'
import { useFormStore } from './store'

// No Context here — the component subscribes straight to the store with selectors.
// Each `useFormStore(selector)` re-renders only when that slice changes. `disabled`
// comes from the enclosing <form>'s pending state via useFormStatus().
export function Fields() {
  const values = useFormStore((s) => s.values)
  const touched = useFormStore((s) => s.touched)
  const setField = useFormStore((s) => s.setField)
  const blur = useFormStore((s) => s.blur)
  const { pending } = useFormStatus()

  const errors = validateOrderForm(values)
  const errorFor = (field: OrderFormField) => (touched[field] ? errors[field] : undefined)
  const disabled = pending

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <TextField
        label="Name"
        value={values.name}
        onChange={(v) => setField('name', v)}
        onBlur={() => blur('name')}
        error={errorFor('name')}
        placeholder="Jane Doe"
        disabled={disabled}
      />
      <TextField
        label="Email"
        type="email"
        value={values.email}
        onChange={(v) => setField('email', v)}
        onBlur={() => blur('email')}
        error={errorFor('email')}
        placeholder="jane@pizza.dev"
        disabled={disabled}
      />
      <TextField
        label="Phone"
        value={values.phone}
        onChange={(v) => setField('phone', v)}
        onBlur={() => blur('phone')}
        error={errorFor('phone')}
        placeholder="+1 555 0100"
        disabled={disabled}
      />
      <SelectField
        label="Delivery time"
        value={values.deliveryTime}
        onChange={(v) => setField('deliveryTime', v as OrderForm['deliveryTime'])}
        options={DELIVERY_OPTIONS}
        disabled={disabled}
      />
      <TextField
        className="sm:col-span-2"
        label="Address"
        value={values.address}
        onChange={(v) => setField('address', v)}
        onBlur={() => blur('address')}
        error={errorFor('address')}
        placeholder="123 Dough St, Napoli"
        disabled={disabled}
      />
      <div className="sm:col-span-2">
        <TextArea
          label="Notes (optional)"
          value={values.notes}
          onChange={(v) => setField('notes', v)}
          placeholder="Ring the bell twice"
          disabled={disabled}
        />
      </div>
    </div>
  )
}
