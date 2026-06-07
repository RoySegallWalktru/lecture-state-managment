import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import { cartItemCount, cartTotal, lineSubtotal } from '../../../shared/pricing'
import type { CartLine, HalfId, LineTopping, Pizza, SauceLevel, Topping } from '../../../shared/types'
import { cartReducer, INITIAL_CART } from './cartReducer'

export interface CartApi {
  lines: CartLine[]
  globalToppings: LineTopping[]
  total: number
  itemCount: number
  isGlobalActive: (toppingId: string) => boolean
  subtotalFor: (line: CartLine) => number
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

const CartContext = createContext<CartApi | null>(null)

export function useCart(): CartApi {
  const api = useContext(CartContext)
  if (!api) throw new Error('useCart must be used inside <CartProvider>')
  return api
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_CART)
  const api = useMemo<CartApi>(
    () => ({
      lines: state.lines,
      globalToppings: state.globalToppings,
      total: cartTotal(state.lines, state.globalToppings),
      itemCount: cartItemCount(state.lines),
      isGlobalActive: (id) => state.globalToppings.some((t) => t.toppingId === id),
      subtotalFor: (line) => lineSubtotal(line, state.globalToppings),
      addPizza: (pizza) => dispatch({ type: 'add', pizza }),
      removeLine: (lineId) => dispatch({ type: 'remove', lineId }),
      increment: (lineId) => dispatch({ type: 'inc', lineId }),
      decrement: (lineId) => dispatch({ type: 'dec', lineId }),
      toggleHalfTopping: (lineId, side, topping) => dispatch({ type: 'toggleHalfTopping', lineId, side, topping }),
      toggleExtra: (lineId, side, toppingId) => dispatch({ type: 'toggleExtra', lineId, side, toppingId }),
      setSauce: (lineId, side, level) => dispatch({ type: 'setSauce', lineId, side, level }),
      toggleGlobalTopping: (topping) => dispatch({ type: 'toggleGlobal', topping }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state],
  )
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}
