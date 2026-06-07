import { describe, expect, it } from 'vitest'
import { MENU, TOPPINGS } from '../../../shared/data'
import { CartStore } from './CartStore'

const margherita = MENU.find((p) => p.id === 'margherita')! // base 9
const extraCheese = TOPPINGS.find((t) => t.id === 'extra-cheese')! // 1.5
const olives = TOPPINGS.find((t) => t.id === 'olives')! // 0.75

describe('CartStore (mobx, nested half models)', () => {
  it('mutates each half model in place and recomputes the total', () => {
    const store = new CartStore()
    store.addPizza(margherita)
    const line = store.lines[0]
    line.halves.left.toggleTopping(extraCheese) // +1.5 on the left
    line.halves.right.toggleTopping(olives) // +0.75 on the right
    expect(store.total).toBe(11.25) // 9 + 1.5 + 0.75
  })

  it('doubles an "extra" topping and adds the extra-sauce surcharge', () => {
    const store = new CartStore()
    store.addPizza(margherita)
    const half = store.lines[0].halves.left
    half.toggleTopping(extraCheese) // 1.5
    half.toggleExtra(extraCheese.id) // 1.5 * 2 = 3
    half.setSauce('extra') // +0.5
    expect(store.total).toBe(12.5) // 9 + 3 + 0.5
  })

  it('keeps the two halves independent', () => {
    const store = new CartStore()
    store.addPizza(margherita)
    store.lines[0].halves.left.toggleTopping(olives)
    expect(store.lines[0].halves.left.toppings).toHaveLength(1)
    expect(store.lines[0].halves.right.toppings).toHaveLength(0)
  })

  it('tracks quantity and clears', () => {
    const store = new CartStore()
    store.addPizza(margherita)
    store.lines[0].increment()
    expect(store.itemCount).toBe(2)
    store.clear()
    expect(store.lines).toHaveLength(0)
  })
})
