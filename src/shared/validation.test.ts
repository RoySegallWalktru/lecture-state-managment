import { describe, expect, it } from 'vitest'
import { EMPTY_ORDER_FORM, isFormValid, validateOrderForm } from './validation'
import type { OrderForm } from './types'

const valid: OrderForm = {
  name: 'Jane Doe',
  email: 'jane@pizza.dev',
  phone: '+1 555 0100',
  address: '123 Dough St, Napoli',
  deliveryTime: 'asap',
  notes: '',
}

describe('validateOrderForm', () => {
  it('flags every required field as missing when empty', () => {
    const errors = validateOrderForm(EMPTY_ORDER_FORM)
    expect(errors).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      phone: expect.any(String),
      address: expect.any(String),
    })
  })

  it('passes a fully valid form', () => {
    expect(validateOrderForm(valid)).toEqual({})
    expect(isFormValid(valid)).toBe(true)
  })

  it('rejects a malformed email', () => {
    expect(validateOrderForm({ ...valid, email: 'nope' }).email).toBeDefined()
  })

  it('rejects a too-short address', () => {
    expect(validateOrderForm({ ...valid, address: '123' }).address).toBeDefined()
  })

  it('does not require notes', () => {
    expect(validateOrderForm({ ...valid, notes: '' }).notes).toBeUndefined()
  })
})
