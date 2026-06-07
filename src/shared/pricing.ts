import type { CartLine, HalfConfig, LineTopping, SauceLevel } from './types'

// Pure pricing math over the nested half-&-half model. All three approaches reuse
// these helpers, so they produce IDENTICAL numbers — only the reactivity mechanism
// that recomputes them differs (useMemo vs mobx computed vs a zustand selector).

const SAUCE_SURCHARGE: Record<SauceLevel, number> = { none: 0, light: 0, regular: 0, extra: 0.5 }

/** A topping costs double when marked "extra" (extra portion). */
export function toppingCost(t: LineTopping): number {
  return t.extra ? t.price * 2 : t.price
}

/** Cost from one half: its sauce surcharge + all its toppings. */
export function halfCost(half: HalfConfig): number {
  const toppings = half.toppings.reduce((sum, t) => sum + toppingCost(t), 0)
  return SAUCE_SURCHARGE[half.sauce.level] + toppings
}

/** Price of a single pizza: base + both halves + every global topping. */
export function lineUnitPrice(line: CartLine, globalToppings: LineTopping[]): number {
  const halves = halfCost(line.halves.left) + halfCost(line.halves.right)
  const global = globalToppings.reduce((sum, t) => sum + toppingCost(t), 0)
  return line.pizza.basePrice + halves + global
}

export function lineSubtotal(line: CartLine, globalToppings: LineTopping[]): number {
  return round(lineUnitPrice(line, globalToppings) * line.quantity)
}

export function cartTotal(lines: CartLine[], globalToppings: LineTopping[]): number {
  return round(lines.reduce((sum, line) => sum + lineSubtotal(line, globalToppings), 0))
}

export function cartItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0)
}

/** Avoid floating-point dust like 9.450000000000001. */
function round(n: number): number {
  return Math.round(n * 100) / 100
}
