// Shared domain types. Every approach (hooks / mobx / zustand) speaks these same
// shapes, so the ONLY thing that differs between implementations is how state is
// stored and made reactive — not the data model.

/** A topping from the catalogue. `price` is per pizza. */
export interface Topping {
  id: string
  name: string
  price: number
}

/** A base pizza on the menu. */
export interface Pizza {
  id: string
  name: string
  description: string
  basePrice: number
}

/** A topping as it sits on a half — a snapshot of name + price plus an
 *  `extra` (double-portion) flag, which is the deepest editable leaf. */
export interface LineTopping {
  toppingId: string
  name: string
  price: number
  extra: boolean
}

export type SauceLevel = 'none' | 'light' | 'regular' | 'extra'
export type HalfId = 'left' | 'right'

/** Sauce config for one half. Kept as its own object so it can grow later. */
export interface SauceConfig {
  level: SauceLevel
}

/** One half of a pizza: its sauce and its own toppings. */
export interface HalfConfig {
  sauce: SauceConfig
  toppings: LineTopping[]
}

/** A pizza split left/right — each side configured independently. */
export interface PizzaHalves {
  left: HalfConfig
  right: HalfConfig
}

/**
 * One line in the cart — the deeply nested structure the showcase is built
 * around. Editing a single leaf reaches FIVE levels down:
 *   cart → lines[] → line → halves → {left|right} → toppings[] → topping.extra
 */
export interface CartLine {
  id: string
  pizza: Pizza
  quantity: number
  halves: PizzaHalves
}

/** The order/contact form values. */
export interface OrderForm {
  name: string
  email: string
  phone: string
  address: string
  deliveryTime: 'asap' | 'lunch' | 'dinner'
  notes: string
}

export type OrderFormField = keyof OrderForm

/** Validation errors keyed by field; absent key = valid field. */
export type OrderFormErrors = Partial<Record<OrderFormField, string>>

/** The four states of an async resource — the classic fetch state machine. */
export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'
