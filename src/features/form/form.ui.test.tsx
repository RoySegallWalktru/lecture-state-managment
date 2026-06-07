import { screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithClient } from '../../test/renderWithClient'
import type { OrderForm } from '../../shared/types'

// placeOrder is the form's server write (a TSQ mutation) — mock it so submits resolve
// instantly instead of waiting on the simulated latency.
vi.mock('../../shared/api', () => ({
  fetchMenu: vi.fn(),
  fetchToppings: vi.fn(),
  placeOrder: vi.fn(async (values: OrderForm) => ({ id: 'order-test', values })),
}))
import FormHooks from './hooks'
import FormMobx from './mobx'
import FormZustand from './zustand'
import { useFormStore } from './zustand/store'

// The SAME behavioural test, run against all three implementations — proof they
// behave identically. Each store's own unit tests live next to the store:
//   mobx/FormStore.test.ts, zustand/store.test.ts
// (the hooks form keeps its state in-component, so it's covered only here).

const IMPLEMENTATIONS = [
  ['Hooks', FormHooks],
  ['MobX', FormMobx],
  ['Zustand', FormZustand],
] as const

describe.each(IMPLEMENTATIONS)('Order form UI — %s', (_name, Form) => {
  beforeEach(() => useFormStore.getState().reset())

  async function fillValid(user: UserEvent) {
    await user.type(screen.getByPlaceholderText('Jane Doe'), 'Jane Doe')
    await user.type(screen.getByPlaceholderText('jane@pizza.dev'), 'jane@pizza.dev')
    await user.type(screen.getByPlaceholderText('+1 555 0100'), '5551234')
    await user.type(screen.getByPlaceholderText('123 Dough St, Napoli'), '500 Dough Street')
  }

  it('reveals validation errors when submitting an empty form', async () => {
    const user = userEvent.setup()
    renderWithClient(<Form />)
    await user.click(screen.getByRole('button', { name: /place order/i }))
    expect(screen.getByText('Name is required')).toBeInTheDocument()
    expect(screen.getByText(/somewhere to deliver/i)).toBeInTheDocument()
  })

  it('submits a valid order and shows the confirmation', async () => {
    const user = userEvent.setup()
    renderWithClient(<Form />)
    await fillValid(user)
    await user.click(screen.getByRole('button', { name: /place order/i }))
    expect(await screen.findByText(/Order received/i)).toBeInTheDocument()
  })
})
