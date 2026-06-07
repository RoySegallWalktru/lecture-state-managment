import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithClient } from '../../test/renderWithClient'

// The pizza catalogue (menu + toppings) is server data via TanStack Query, so mock
// the API. The cart logic itself still lives in each store and is unit-tested next to
// it: hooks/cartReducer.test.ts, mobx/CartStore.test.ts, zustand/store.test.ts.
vi.mock('../../shared/api', () => ({
  fetchMenu: vi.fn(async () => [{ id: 'margherita', name: 'Margherita', description: 'Classic', basePrice: 9 }]),
  fetchToppings: vi.fn(async () => [{ id: 'extra-cheese', name: 'Extra cheese', price: 1.5 }]),
  placeOrder: vi.fn(),
}))
import PizzaHooks from './hooks'
import PizzaMobx from './mobx'
import PizzaZustand from './zustand'
import { useCartStore } from './zustand/store'

const IMPLEMENTATIONS = [
  ['Hooks', PizzaHooks],
  ['MobX', PizzaMobx],
  ['Zustand', PizzaZustand],
] as const

describe.each(IMPLEMENTATIONS)('Cart UI — %s', (_name, Pizza) => {
  beforeEach(() => useCartStore.getState().clear())

  it('adds a pizza (once the menu loads) and reflects quantity in the count', async () => {
    const user = userEvent.setup()
    renderWithClient(<Pizza />)
    // MenuPanel shows a spinner until the TSQ menu query resolves.
    const addButtons = await screen.findAllByRole('button', { name: 'Add' })
    await user.click(addButtons[0])
    expect(screen.getByText(/1 pizza\(s\)/)).toBeInTheDocument()
    await user.click(screen.getByLabelText('Increase quantity'))
    expect(screen.getByText(/2 pizza\(s\)/)).toBeInTheDocument()
  })
})
