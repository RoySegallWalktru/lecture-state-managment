import { useFormStatus } from 'react-dom'
import type { OrderForm } from '../../../shared/types'
import { SelectField, TextArea, TextField } from '../../../shared/ui'
import { DELIVERY_OPTIONS } from '../shared'
import { useOrderForm } from './FormContext'

// A child component that reads everything from Context — note it takes NO props.
// `disabled` comes from useFormStatus(): the enclosing <form>'s pending state, with
// no prop-drilling and no status field in the store.
export function Fields() {
  const { values, errorFor, setField, blur } = useOrderForm()
  const { pending } = useFormStatus()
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
        // <select> hands back a string; narrow it to the union the form expects.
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
