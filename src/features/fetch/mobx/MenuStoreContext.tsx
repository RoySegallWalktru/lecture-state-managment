import { createContext, useContext, useState, type ReactNode } from 'react'
import { MenuStore } from './MenuStore'

const MenuStoreContext = createContext<MenuStore | null>(null)

export function MenuStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new MenuStore())
  return <MenuStoreContext.Provider value={store}>{children}</MenuStoreContext.Provider>
}

export function useMenuStore(): MenuStore {
  const store = useContext(MenuStoreContext)
  if (!store) throw new Error('useMenuStore must be used inside <MenuStoreProvider>')
  return store
}
