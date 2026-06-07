import type { CartLine, HalfConfig, LineTopping, Pizza, Topping } from './types'

export const SAUCE_OPTIONS = [
  { value: 'none', label: 'No sauce' },
  { value: 'light', label: 'Light sauce' },
  { value: 'regular', label: 'Regular sauce' },
  { value: 'extra', label: 'Extra sauce (+$0.50)' },
]

/** Snapshot a catalogue Topping onto a half (single portion to start). */
export const toLineTopping = (t: Topping): LineTopping => ({
  toppingId: t.id,
  name: t.name,
  price: t.price,
  extra: false,
})

export const emptyHalf = (): HalfConfig => ({ sauce: { level: 'regular' }, toppings: [] })

/**
 * Build a fresh line with two configurable halves. Shared so the hooks reducer
 * and the zustand store create byte-for-byte identical shapes (the mobx version
 * builds the equivalent out of its observable classes).
 */
export function createCartLine(id: string, pizza: Pizza): CartLine {
  return { id, pizza, quantity: 1, halves: { left: emptyHalf(), right: emptyHalf() } }
}
