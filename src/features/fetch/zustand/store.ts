import { create } from 'zustand'
import type { Pizza, RequestStatus } from '../../../shared/types'

// The store no longer fetches — TanStack Query does. It just holds the server data
// TSQ feeds it (via `applyQuery`) plus the client-only `shouldFail` toggle, and keeps
// `reload` pointing at the query's refetch (bound by the bridge). Components still
// select exactly the slice they need.
interface MenuState {
  status: RequestStatus
  pizzas: Pizza[]
  error?: string
  shouldFail: boolean
  reload: () => void
  setShouldFail: (value: boolean) => void
  applyQuery: (status: RequestStatus, pizzas: Pizza[], error?: string) => void
  bindReload: (refetch: () => void) => void
}

export const useMenuStore = create<MenuState>()((set) => ({
  status: 'loading',
  pizzas: [],
  error: undefined,
  shouldFail: false,
  reload: () => {},
  setShouldFail: (shouldFail) => set({ shouldFail }),
  applyQuery: (status, pizzas, error) => set({ status, pizzas, error }),
  bindReload: (refetch) => set({ reload: refetch }),
}))
