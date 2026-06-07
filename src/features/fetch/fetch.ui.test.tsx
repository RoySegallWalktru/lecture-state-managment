import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithClient } from '../../test/renderWithClient'
import type { Pizza } from '../../shared/types'

// The SAME behavioural test across all three implementations — now they all fetch
// through TanStack Query and feed the result into their store. Each store's own unit
// tests live next to the store: mobx/MenuStore.test.ts, zustand/store.test.ts.
vi.mock('../../shared/api', () => ({ fetchMenu: vi.fn(), fetchToppings: vi.fn(), placeOrder: vi.fn() }))
import { fetchMenu } from '../../shared/api'
import FetchHooks from './hooks'
import FetchMobx from './mobx'
import FetchZustand from './zustand'
import { useMenuStore } from './zustand/store'

const PIZZAS: Pizza[] = [{ id: 'margherita', name: 'Margherita', description: 'Tomato, mozzarella, basil', basePrice: 9 }]
const mockFetchMenu = vi.mocked(fetchMenu)

beforeEach(() => {
  mockFetchMenu.mockReset()
  mockFetchMenu.mockImplementation(async ({ shouldFail } = {}) => {
    if (shouldFail) throw new Error('Kitchen is on fire 🔥')
    return PIZZAS
  })
  useMenuStore.setState({ status: 'loading', pizzas: [], error: undefined, shouldFail: false })
})

const IMPLEMENTATIONS = [
  ['Hooks', FetchHooks],
  ['MobX', FetchMobx],
  ['Zustand', FetchZustand],
] as const

describe.each(IMPLEMENTATIONS)('Fetch UI — %s', (_name, Fetch) => {
  it('shows the menu after loading', async () => {
    renderWithClient(<Fetch />)
    expect(await screen.findByText('Margherita')).toBeInTheDocument()
  })

  it('shows an error banner when "Force error" is enabled then reloaded', async () => {
    const user = userEvent.setup()
    renderWithClient(<Fetch />)
    await screen.findByText('Margherita') // initial successful load
    await user.click(screen.getByLabelText(/force error/i))
    await user.click(screen.getByRole('button', { name: /reload/i }))
    expect(await screen.findByText(/fire/i)).toBeInTheDocument()
  })
})
