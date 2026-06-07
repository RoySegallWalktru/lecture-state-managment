import { describe, expect, it } from 'vitest'
import { createCartLine, toLineTopping } from './cart'
import { MENU, TOPPINGS } from './data'
import { cartItemCount, cartTotal, lineSubtotal, lineUnitPrice } from './pricing'

const margherita = MENU.find((p) => p.id === 'margherita')! // base 9
const extraCheese = TOPPINGS.find((t) => t.id === 'extra-cheese')! // 1.5
const olives = TOPPINGS.find((t) => t.id === 'olives')! // 0.75

describe('pricing (half & half)', () => {
  it('sums base + per-half toppings', () => {
    const line = createCartLine('l1', margherita)
    line.halves.left.toppings.push(toLineTopping(extraCheese)) // +1.5 on the left
    line.halves.right.toppings.push(toLineTopping(olives)) // +0.75 on the right
    expect(lineUnitPrice(line, [])).toBe(11.25) // 9 + 1.5 + 0.75
  })

  it('doubles an "extra" topping and adds the extra-sauce surcharge', () => {
    const line = createCartLine('l1', margherita)
    line.halves.left.sauce.level = 'extra' // +0.5
    const cheese = toLineTopping(extraCheese)
    cheese.extra = true // 1.5 * 2 = 3
    line.halves.left.toppings.push(cheese)
    expect(lineUnitPrice(line, [])).toBe(12.5) // 9 + 0.5 + 3
  })

  it('applies global toppings and quantity', () => {
    const line = createCartLine('l1', margherita)
    line.quantity = 2
    const global = [toLineTopping(olives)] // +0.75 on every pizza
    expect(lineSubtotal(line, global)).toBe(19.5) // (9 + 0.75) * 2
    expect(cartTotal([line], global)).toBe(19.5)
    expect(cartItemCount([line])).toBe(2)
  })
})
