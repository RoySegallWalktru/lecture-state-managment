import { QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createTestQueryClient } from '../test/renderWithClient'

// The server-cache layer in isolation: mock the API and assert the query/mutation
// hooks resolve success and error correctly.
vi.mock('./api', () => ({ fetchMenu: vi.fn(), fetchToppings: vi.fn(), placeOrder: vi.fn() }))
import { fetchMenu, placeOrder } from './api'
import { useMenuQuery, usePlaceOrder } from './query'

const PIZZAS = [{ id: 'margherita', name: 'Margherita', description: '', basePrice: 9 }]
const mockFetchMenu = vi.mocked(fetchMenu)
const mockPlaceOrder = vi.mocked(placeOrder)

function wrapper() {
  const client = createTestQueryClient()
  return ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

beforeEach(() => {
  mockFetchMenu.mockReset()
  mockPlaceOrder.mockReset()
})

describe('shared/query', () => {
  it('useMenuQuery resolves to the fetched menu', async () => {
    mockFetchMenu.mockResolvedValue(PIZZAS)
    const { result } = renderHook(() => useMenuQuery(), { wrapper: wrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toHaveLength(1)
  })

  it('useMenuQuery surfaces an error', async () => {
    mockFetchMenu.mockRejectedValue(new Error('Kitchen is on fire 🔥'))
    const { result } = renderHook(() => useMenuQuery({ shouldFail: true }), { wrapper: wrapper() })
    await waitFor(() => expect(result.current.isError).toBe(true))
    expect(result.current.error).toBeInstanceOf(Error)
  })

  it('usePlaceOrder mutation posts the order', async () => {
    const values = { name: 'Jane', email: 'j@p.dev', phone: '5551234', address: '123 Dough St', deliveryTime: 'asap', notes: '' } as const
    mockPlaceOrder.mockResolvedValue({ id: 'order-jane', values })
    const { result } = renderHook(() => usePlaceOrder(), { wrapper: wrapper() })
    await result.current.mutateAsync(values)
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data?.id).toBe('order-jane')
  })
})
