import { describe, expect, it, vi } from 'vitest'
import { MenuStore } from './MenuStore'

const PIZZA = { id: 'margherita', name: 'Margherita', description: '', basePrice: 9 }

// The store no longer fetches — it holds what the TSQ bridge feeds it. So we test the
// setters/derivations directly; the actual network call is covered in shared/query.test.tsx.
describe('MenuStore (mobx — holds what TSQ feeds it)', () => {
  it('starts loading and mirrors a successful query', () => {
    const store = new MenuStore()
    expect(store.status).toBe('loading')
    store.applyQuery('success', [PIZZA])
    expect(store.status).toBe('success')
    expect(store.pizzas).toHaveLength(1)
  })

  it('captures an error message', () => {
    const store = new MenuStore()
    store.applyQuery('error', [], 'Kitchen is on fire 🔥')
    expect(store.status).toBe('error')
    expect(store.error).toMatch(/fire/i)
  })

  it('toggles shouldFail and delegates reload to the bound refetch', () => {
    const store = new MenuStore()
    store.setShouldFail(true)
    expect(store.shouldFail).toBe(true)
    const refetch = vi.fn()
    store.bindReload(refetch)
    store.reload()
    expect(refetch).toHaveBeenCalledOnce()
  })
})
