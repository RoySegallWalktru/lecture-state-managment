import { createContext, useContext, useState, type ReactNode } from 'react'
import { FormStore } from './FormStore'

// ★ The Context showcase ★
// A MobX store is just an object, so the idiomatic way to share it is plain React
// Context. The Provider creates ONE store (via useState's lazy initializer so it
// survives re-renders) and every descendant grabs it with `useFormStore()` —
// no props threaded through the tree.

const FormStoreContext = createContext<FormStore | null>(null)

export function FormStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => new FormStore())
  return <FormStoreContext.Provider value={store}>{children}</FormStoreContext.Provider>
}

export function useFormStore(): FormStore {
  const store = useContext(FormStoreContext)
  if (!store) throw new Error('useFormStore must be used inside <FormStoreProvider>')
  return store
}
