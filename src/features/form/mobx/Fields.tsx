import { observer } from 'mobx-react-lite'
import { useFormStatus } from 'react-dom'
import type { OrderForm } from '../../../shared/types'
import { SelectField, TextArea, TextField } from '../../../shared/ui'
import { DELIVERY_OPTIONS } from '../shared'
import { useFormStore } from './FormStoreContext'

// `observer` makes this re-render whenever the observables it reads change. It pulls
// the store from Context — no props. `disabled` comes from the enclosing <form>'s
// pending state via useFormStatus(), not from a status field on the store.
export const Fields = observer(function Fields() {
  const store = useFormStore()
  const { pending } = useFormStatus()
  const disabled = pending

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <TextField
        label="Name"
        value={store.values.name}
        onChange={(v) => store.setField('name', v)}
        onBlur={() => store.blur('name')}
        error={store.errorFor('name')}
        placeholder="Jane Doe"
        disabled={disabled}
      />
      <TextField
        label="Email"
        type="email"
        value={store.values.email}
        onChange={(v) => store.setField('email', v)}
        onBlur={() => store.blur('email')}
        error={store.errorFor('email')}
        placeholder="jane@pizza.dev"
        disabled={disabled}
      />
      <TextField
        label="Phone"
        value={store.values.phone}
        onChange={(v) => store.setField('phone', v)}
        onBlur={() => store.blur('phone')}
        error={store.errorFor('phone')}
        placeholder="+1 555 0100"
        disabled={disabled}
      />
      <SelectField
        label="Delivery time"
        value={store.values.deliveryTime}
        onChange={(v) => store.setField('deliveryTime', v as OrderForm['deliveryTime'])}
        options={DELIVERY_OPTIONS}
        disabled={disabled}
      />
      <TextField
        className="sm:col-span-2"
        label="Address"
        value={store.values.address}
        onChange={(v) => store.setField('address', v)}
        onBlur={() => store.blur('address')}
        error={store.errorFor('address')}
        placeholder="123 Dough St, Napoli"
        disabled={disabled}
      />
      <div className="sm:col-span-2">
        <TextArea
          label="Notes (optional)"
          value={store.values.notes}
          onChange={(v) => store.setField('notes', v)}
          placeholder="Ring the bell twice"
          disabled={disabled}
        />
      </div>
    </div>
  )
})
