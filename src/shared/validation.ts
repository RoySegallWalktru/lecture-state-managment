import type { OrderForm, OrderFormErrors } from './types'

export const EMPTY_ORDER_FORM: OrderForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  deliveryTime: 'asap',
  notes: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[\d+().\s-]{7,}$/

/**
 * Pure validator shared by all three form implementations. Each approach decides
 * *when* to run it and *how* errors reach the inputs — the rules themselves live
 * here once.
 */
export function validateOrderForm(values: OrderForm): OrderFormErrors {
  const errors: OrderFormErrors = {}

  if (!values.name.trim()) errors.name = 'Name is required'
  else if (values.name.trim().length < 2) errors.name = 'Name is too short'

  if (!values.email.trim()) errors.email = 'Email is required'
  else if (!EMAIL_RE.test(values.email)) errors.email = 'That email looks off'

  if (!values.phone.trim()) errors.phone = 'Phone is required'
  else if (!PHONE_RE.test(values.phone)) errors.phone = 'Use digits, spaces, +, - or ()'

  if (!values.address.trim()) errors.address = 'We need somewhere to deliver'
  else if (values.address.trim().length < 6) errors.address = 'Address is too short'

  return errors
}

export function isFormValid(values: OrderForm): boolean {
  return Object.keys(validateOrderForm(values)).length === 0
}
