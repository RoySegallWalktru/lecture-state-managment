import { createCartLine, toLineTopping } from '../../../shared/cart'
import type { CartLine, HalfConfig, HalfId, LineTopping, Pizza, SauceLevel, Topping } from '../../../shared/types'

export interface CartState {
  lines: CartLine[]
  globalToppings: LineTopping[]
  nextId: number
}

export type CartAction =
  | { type: 'add'; pizza: Pizza }
  | { type: 'remove'; lineId: string }
  | { type: 'inc'; lineId: string }
  | { type: 'dec'; lineId: string }
  | { type: 'toggleHalfTopping'; lineId: string; side: HalfId; topping: Topping }
  | { type: 'toggleExtra'; lineId: string; side: HalfId; toppingId: string }
  | { type: 'setSauce'; lineId: string; side: HalfId; level: SauceLevel }
  | { type: 'toggleGlobal'; topping: Topping }
  | { type: 'clear' }

export const INITIAL_CART: CartState = { lines: [], globalToppings: [], nextId: 1 }

const toggleInList = (list: LineTopping[], t: Topping): LineTopping[] =>
  list.some((x) => x.toppingId === t.id) ? list.filter((x) => x.toppingId !== t.id) : [...list, toLineTopping(t)]

// Rebuild exactly one half of one line, immutably. Even with this helper you can
// feel how many layers an update must thread through.
function patchHalf(
  state: CartState,
  lineId: string,
  side: HalfId,
  patch: (half: HalfConfig) => HalfConfig,
): CartState {
  return {
    ...state,
    lines: state.lines.map((l) => (l.id === lineId ? { ...l, halves: { ...l.halves, [side]: patch(l.halves[side]) } } : l)),
  }
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add':
      return { ...state, nextId: state.nextId + 1, lines: [...state.lines, createCartLine(`line-${state.nextId}`, action.pizza)] }
    case 'remove':
      return { ...state, lines: state.lines.filter((l) => l.id !== action.lineId) }
    case 'inc':
      return { ...state, lines: state.lines.map((l) => (l.id === action.lineId ? { ...l, quantity: l.quantity + 1 } : l)) }
    case 'dec':
      return { ...state, lines: state.lines.map((l) => (l.id === action.lineId ? { ...l, quantity: Math.max(1, l.quantity - 1) } : l)) }
    case 'toggleHalfTopping':
      return patchHalf(state, action.lineId, action.side, (half) => ({ ...half, toppings: toggleInList(half.toppings, action.topping) }))
    case 'setSauce':
      return patchHalf(state, action.lineId, action.side, (half) => ({ ...half, sauce: { ...half.sauce, level: action.level } }))
    case 'toggleExtra':
      // The DEEPEST update, written out in full — this 5-level spread pyramid is
      // exactly the friction that pushes teams toward MobX / Immer:
      return {
        ...state,
        lines: state.lines.map((l) =>
          l.id !== action.lineId
            ? l
            : {
                ...l,
                halves: {
                  ...l.halves,
                  [action.side]: {
                    ...l.halves[action.side],
                    toppings: l.halves[action.side].toppings.map((t) =>
                      t.toppingId === action.toppingId ? { ...t, extra: !t.extra } : t,
                    ),
                  },
                },
              },
        ),
      }
    case 'toggleGlobal':
      return { ...state, globalToppings: toggleInList(state.globalToppings, action.topping) }
    case 'clear':
      return INITIAL_CART
  }
}
