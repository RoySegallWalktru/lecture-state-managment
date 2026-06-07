import { describe, expect, it } from 'vitest'
import { FormStore } from './FormStore'

function fillValid(s: FormStore) {
  s.setField('name', 'Jane')
  s.setField('email', 'jane@pizza.dev')
  s.setField('phone', '5551234')
  s.setField('address', '123 Dough St')
}

// Field state only now — submission moved to useActionState + a TSQ mutation (tested
// in form.ui.test.tsx). So we test values, derived errors, touched, and reset.
describe('FormStore (mobx — field state)', () => {
  it('derives errors + isValid from values', () => {
    const s = new FormStore()
    expect(s.isValid).toBe(false)
    fillValid(s)
    expect(s.isValid).toBe(true)
    expect(s.errors).toEqual({})
  })

  it('reveals a field error only after it is touched', () => {
    const s = new FormStore()
    expect(s.errorFor('name')).toBeUndefined()
    s.blur('name')
    expect(s.errorFor('name')).toBe('Name is required')
  })

  it('touchAll reveals every error at once', () => {
    const s = new FormStore()
    s.touchAll()
    expect(s.errorFor('email')).toBeDefined()
    expect(s.errorFor('address')).toBeDefined()
  })

  it('reset clears values and touched', () => {
    const s = new FormStore()
    fillValid(s)
    s.touchAll()
    s.reset()
    expect(s.values.name).toBe('')
    expect(s.errorFor('name')).toBeUndefined()
  })
})
