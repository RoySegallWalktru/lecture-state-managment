import { beforeEach, describe, expect, it } from 'vitest'
import { useFormStore } from './store'

beforeEach(() => useFormStore.getState().reset())

// Field state only now — submission moved to useActionState + a TSQ mutation
// (tested in form.ui.test.tsx).
describe('form store (zustand — field state)', () => {
  it('updates a field', () => {
    useFormStore.getState().setField('name', 'Jane')
    expect(useFormStore.getState().values.name).toBe('Jane')
  })

  it('blur marks one field touched; touchAll marks all', () => {
    useFormStore.getState().blur('name')
    expect(useFormStore.getState().touched.name).toBe(true)
    useFormStore.getState().touchAll()
    expect(useFormStore.getState().touched.email).toBe(true)
  })

  it('reset clears values and touched', () => {
    useFormStore.getState().setField('name', 'Jane')
    useFormStore.getState().touchAll()
    useFormStore.getState().reset()
    expect(useFormStore.getState().values.name).toBe('')
    expect(useFormStore.getState().touched.name).toBeUndefined()
  })
})
