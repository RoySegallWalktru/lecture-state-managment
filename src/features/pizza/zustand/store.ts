import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { createCartLine, toLineTopping } from '../../../shared/cart'
import { cartItemCount, cartTotal } from '../../../shared/pricing'
import type { CartLine, HalfId, LineTopping, Pizza, SauceLevel, Topping } from '../../../shared/types'

interface CartState {
  lines: CartLine[]
  globalToppings: LineTopping[]
  seq: number
  addPizza: (pizza: Pizza) => void
  removeLine: (lineId: string) => void
  increment: (lineId: string) => void
  decrement: (lineId: string) => void
  toggleHalfTopping: (lineId: string, side: HalfId, topping: Topping) => void
  toggleExtra: (lineId: string, side: HalfId, toppingId: string) => void
  setSauce: (lineId: string, side: HalfId, level: SauceLevel) => void
  toggleGlobalTopping: (topping: Topping) => void
  clear: () => void
}

// The `immer` middleware lets every action "mutate" a draft, so even 5-levels-deep
// updates are one-liners — yet the store stays an immutable snapshot underneath.
export const useCartStore = create<CartState>()(
  immer((set) => ({
    lines: [],
    globalToppings: [],
    seq: 0,
    addPizza: (pizza) =>
      set((s) => {
        s.seq += 1
        s.lines.push(createCartLine(`line-${s.seq}`, pizza))
      }),
    removeLine: (lineId) =>
      set((s) => {
        s.lines = s.lines.filter((l) => l.id !== lineId)
      }),
    increment: (lineId) =>
      set((s) => {
        const line = s.lines.find((l) => l.id === lineId)
        if (line) line.quantity += 1
      }),
    decrement: (lineId) =>
      set((s) => {
        const line = s.lines.find((l) => l.id === lineId)
        if (line) line.quantity = Math.max(1, line.quantity - 1)
      }),
    toggleHalfTopping: (lineId, side, t) =>
      set((s) => {
        const half = s.lines.find((l) => l.id === lineId)?.halves[side]
        if (!half) return
        const index = half.toppings.findIndex((x) => x.toppingId === t.id)
        if (index >= 0) half.toppings.splice(index, 1)
        else half.toppings.push(toLineTopping(t))
      }),
    toggleExtra: (lineId, side, toppingId) =>
      set((s) => {
        // The deepest update is just a property assignment on the draft:
        const topping = s.lines.find((l) => l.id === lineId)?.halves[side].toppings.find((t) => t.toppingId === toppingId)
        if (topping) topping.extra = !topping.extra
      }),
    setSauce: (lineId, side, level) =>
      set((s) => {
        const half = s.lines.find((l) => l.id === lineId)?.halves[side]
        if (half) half.sauce.level = level
      }),
    toggleGlobalTopping: (t) =>
      set((s) => {
        const index = s.globalToppings.findIndex((x) => x.toppingId === t.id)
        if (index >= 0) s.globalToppings.splice(index, 1)
        else s.globalToppings.push(toLineTopping(t))
      }),
    clear: () =>
      set((s) => {
        s.lines = []
        s.globalToppings = []
        s.seq = 0
      }),
  })),
)

export const selectTotal = (s: CartState) => cartTotal(s.lines, s.globalToppings)
export const selectItemCount = (s: CartState) => cartItemCount(s.lines)
