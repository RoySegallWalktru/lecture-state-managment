import { describe, expect, it } from 'vitest'
import { MENU, TOPPINGS } from '../../../shared/data'
import { cartTotal } from '../../../shared/pricing'
import { cartReducer, INITIAL_CART } from './cartReducer'

const margherita = MENU.find((p) => p.id === 'margherita')! // base 9
const extraCheese = TOPPINGS.find((t) => t.id === 'extra-cheese')! // 1.5

describe('cartReducer (hooks)', () => {
  it('adds a line with two empty, regular-sauce halves', () => {
    const state = cartReducer(INITIAL_CART, { type: 'add', pizza: margherita })
    expect(state.lines).toHaveLength(1)
    expect(state.lines[0].halves.left.toppings).toEqual([])
    expect(state.lines[0].halves.right.sauce.level).toBe('regular')
  })

  it('toggles a topping onto ONE half only', () => {
    let state = cartReducer(INITIAL_CART, { type: 'add', pizza: margherita })
    const id = state.lines[0].id
    state = cartReducer(state, { type: 'toggleHalfTopping', lineId: id, side: 'left', topping: extraCheese })
    expect(state.lines[0].halves.left.toppings).toHaveLength(1)
    expect(state.lines[0].halves.right.toppings).toHaveLength(0)
  })

  it('flips the deep "extra" leaf and doubles that topping', () => {
    let state = cartReducer(INITIAL_CART, { type: 'add', pizza: margherita })
    const id = state.lines[0].id
    state = cartReducer(state, { type: 'toggleHalfTopping', lineId: id, side: 'left', topping: extraCheese })
    expect(cartTotal(state.lines, [])).toBe(10.5) // 9 + 1.5
    state = cartReducer(state, { type: 'toggleExtra', lineId: id, side: 'left', toppingId: extraCheese.id })
    expect(state.lines[0].halves.left.toppings[0].extra).toBe(true)
    expect(cartTotal(state.lines, [])).toBe(12) // 9 + 3
  })

  it('sets sauce and applies the extra-sauce surcharge', () => {
    let state = cartReducer(INITIAL_CART, { type: 'add', pizza: margherita })
    const id = state.lines[0].id
    state = cartReducer(state, { type: 'setSauce', lineId: id, side: 'left', level: 'extra' })
    expect(state.lines[0].halves.left.sauce.level).toBe('extra')
    expect(cartTotal(state.lines, [])).toBe(9.5) // 9 + 0.5
  })

  it('does not mutate the previous state', () => {
    const first = cartReducer(INITIAL_CART, { type: 'add', pizza: margherita })
    const second = cartReducer(first, { type: 'inc', lineId: first.lines[0].id })
    expect(first.lines[0].quantity).toBe(1)
    expect(second.lines[0].quantity).toBe(2)
  })
})
