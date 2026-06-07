import { makeAutoObservable } from 'mobx'
import { toLineTopping } from '../../../shared/cart'
import { cartItemCount, cartTotal, lineSubtotal } from '../../../shared/pricing'
import type { CartLine, HalfConfig, LineTopping, Pizza, SauceLevel, Topping } from '../../../shared/types'

// Level 2 of the nested store: a half is its OWN observable with its own methods.
// You mutate it directly — `half.toggleExtra(id)` — and MobX tracks the change.
export class HalfModel implements HalfConfig {
  sauce = { level: 'regular' as SauceLevel }
  toppings: LineTopping[] = []

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true })
  }

  setSauce(level: SauceLevel) {
    this.sauce.level = level
  }

  toggleTopping(t: Topping) {
    const index = this.toppings.findIndex((x) => x.toppingId === t.id)
    if (index >= 0) this.toppings.splice(index, 1)
    else this.toppings.push(toLineTopping(t))
  }

  toggleExtra(toppingId: string) {
    const topping = this.toppings.find((x) => x.toppingId === toppingId)
    if (topping) topping.extra = !topping.extra
  }
}

// Level 1: a line owns two halves (each a HalfModel).
export class CartLineModel implements CartLine {
  quantity = 1
  halves = { left: new HalfModel(), right: new HalfModel() }

  constructor(
    public id: string,
    public pizza: Pizza,
  ) {
    makeAutoObservable(this, {}, { autoBind: true })
  }

  increment() {
    this.quantity++
  }

  decrement() {
    this.quantity = Math.max(1, this.quantity - 1)
  }
}

export class CartStore {
  lines: CartLineModel[] = []
  globalToppings: LineTopping[] = []
  private seq = 0

  constructor() {
    // Derivations called during render must NOT be actions (actions run untracked).
    makeAutoObservable(this, { subtotalFor: false, isGlobalActive: false }, { autoBind: true })
  }

  get total(): number {
    return cartTotal(this.lines, this.globalToppings)
  }

  get itemCount(): number {
    return cartItemCount(this.lines)
  }

  subtotalFor(line: CartLine): number {
    return lineSubtotal(line, this.globalToppings)
  }

  isGlobalActive(toppingId: string): boolean {
    return this.globalToppings.some((t) => t.toppingId === toppingId)
  }

  addPizza(pizza: Pizza) {
    this.lines.push(new CartLineModel(`line-${++this.seq}`, pizza))
  }

  removeLine(lineId: string) {
    const index = this.lines.findIndex((l) => l.id === lineId)
    if (index >= 0) this.lines.splice(index, 1)
  }

  toggleGlobalTopping(t: Topping) {
    const index = this.globalToppings.findIndex((x) => x.toppingId === t.id)
    if (index >= 0) this.globalToppings.splice(index, 1)
    else this.globalToppings.push(toLineTopping(t))
  }

  clear() {
    this.lines = []
    this.globalToppings = []
  }
}
