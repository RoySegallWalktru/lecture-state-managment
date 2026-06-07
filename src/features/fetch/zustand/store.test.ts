import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useMenuStore } from './store'

const PIZZA = { id: 'margherita', name: 'Margherita', description: '', basePrice: 9 }

beforeEach(() => {
  useMenuStore.setState({ status: 'loading', pizzas: [], error: undefined, shouldFail: false, reload: () => {} })
})

// The store no longer fetches — it holds what the TSQ bridge feeds it via applyQuery.
describe('menu store (zustand — holds what TSQ feeds it)', () => {
  it('mirrors a successful query', () => {
    useMenuStore.getState().applyQuery('success', [PIZZA])
    expect(useMenuStore.getState().status).toBe('success')
    expect(useMenuStore.getState().pizzas).toHaveLength(1)
  })

  it('captures an error', () => {
    useMenuStore.getState().applyQuery('error', [], 'boom')
    expect(useMenuStore.getState().status).toBe('error')
    expect(useMenuStore.getState().error).toBe('boom')
  })

  it('binds reload to the query refetch', () => {
    const refetch = vi.fn()
    useMenuStore.getState().bindReload(refetch)
    useMenuStore.getState().reload()
    expect(refetch).toHaveBeenCalledOnce()
  })
})
