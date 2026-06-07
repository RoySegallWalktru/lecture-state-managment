import { makeAutoObservable } from 'mobx'
import type { OrderForm, OrderFormErrors, OrderFormField } from '../../../shared/types'
import { EMPTY_ORDER_FORM, validateOrderForm } from '../../../shared/validation'

/**
 * The modern MobX style: a plain class + a single `makeAutoObservable(this)` call.
 *   - fields  -> observable      - getters -> computed (cached)    - methods -> action
 * `errorFor` is excluded because it's a *derivation*, not a mutation — leaving it a
 * plain method keeps the observable reads inside it tracked by observers.
 *
 * This store holds ONLY the editable field state now. The submit/pending/result
 * lifecycle moved to useActionState + a TanStack Query mutation (see index.tsx), so
 * there's no `status` machine and no `setTimeout` here anymore.
 */
export class FormStore {
  values: OrderForm = { ...EMPTY_ORDER_FORM }
  touched: Partial<Record<OrderFormField, boolean>> = {}

  constructor() {
    makeAutoObservable(this, { errorFor: false }, { autoBind: true })
  }

  get errors(): OrderFormErrors {
    return validateOrderForm(this.values)
  }

  get isValid(): boolean {
    return Object.keys(this.errors).length === 0
  }

  errorFor(field: OrderFormField): string | undefined {
    return this.touched[field] ? this.errors[field] : undefined
  }

  // Just assign — MobX records the mutation. Indexed assignment with a generic key
  // is fully type-safe, so no cast is needed here.
  setField<K extends OrderFormField>(field: K, value: OrderForm[K]) {
    this.values[field] = value
  }

  blur(field: OrderFormField) {
    this.touched[field] = true
  }

  touchAll() {
    for (const key of Object.keys(this.values) as OrderFormField[]) this.touched[key] = true
  }

  reset() {
    this.values = { ...EMPTY_ORDER_FORM }
    this.touched = {}
  }
}
