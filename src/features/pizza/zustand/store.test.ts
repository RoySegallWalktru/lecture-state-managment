import { beforeEach, describe, expect, it } from 'vitest'
import { MENU, TOPPINGS } from '../../../shared/data'
import { selectItemCount, selectTotal, useCartStore } from './store'

const margherita = MENU.find((p) => p.id === 'margherita')! // base 9
const extraCheese = TOPPINGS.find((t) => t.id === 'extra-cheese')! // 1.5
const olives = TOPPINGS.find((t) => t.id === 'olives')! // 0.75

describe('cart store (zustand + immer, nested halves)', () => {
  beforeEach(() => useCartStore.getState().clear())

  it('mutates a draft deep in the tree and derives totals via selectors', () => {
    const store = useCartStore.getState()
    store.addPizza(margherita)
    const id = useCartStore.getState().lines[0].id
    store.toggleHalfTopping(id, 'left', extraCheese) // +1.5
    store.toggleExtra(id, 'left', extraCheese.id) // *2 => 3
    store.setSauce(id, 'right', 'extra') // +0.5
    expect(selectTotal(useCartStore.getState())).toBe(12.5) // 9 + 3 + 0.5
    expect(selectItemCount(useCartStore.getState())).toBe(1)
  })

  it('keeps the two halves independent', () => {
    const store = useCartStore.getState()
    store.addPizza(margherita)
    const id = useCartStore.getState().lines[0].id
    store.toggleHalfTopping(id, 'left', olives)
    const line = useCartStore.getState().lines[0]
    expect(line.halves.left.toppings).toHaveLength(1)
    expect(line.halves.right.toppings).toHaveLength(0)
  })
})
