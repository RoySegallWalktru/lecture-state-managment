import { createContext, useContext, useState, type ReactNode } from 'react'
import { CartStore } from './CartStore'

const CartStoreContext = createContext<CartStore | null>(null)

export function CartStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new CartStore())
  return <CartStoreContext.Provider value={store}>{children}</CartStoreContext.Provider>
}

export function useCartStore(): CartStore {
  const store = useContext(CartStoreContext)
  if (!store) throw new Error('useCartStore must be used inside <CartStoreProvider>')
  return store
}
