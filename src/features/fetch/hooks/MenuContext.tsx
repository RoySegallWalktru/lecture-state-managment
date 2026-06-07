import { createContext, useContext, useState, type ReactNode } from 'react'
import { queryErrorMessage, toRequestStatus, useMenuQuery } from '../../../shared/query'
import type { Pizza, RequestStatus } from '../../../shared/types'

// The hooks approach now leans entirely on TanStack Query: for async server data,
// the "store" IS the query cache. Gone are the useState machine, the useRef mirror,
// and the hand-rolled AbortController — TSQ owns loading/error/refetch and cancels
// in-flight requests via the signal it hands to fetchMenu. `shouldFail` is the only
// genuinely client-side bit, so it stays plain local state.

export interface MenuApi {
  status: RequestStatus
  pizzas: Pizza[]
  error?: string
  shouldFail: boolean
  setShouldFail: (value: boolean) => void
  reload: () => void
}

function useMenu(): MenuApi {
  const [shouldFail, setShouldFail] = useState(false)
  const query = useMenuQuery({ scope: 'hooks', shouldFail })
  return {
    status: toRequestStatus(query),
    pizzas: query.data ?? [],
    error: query.isError ? queryErrorMessage(query.error) : undefined,
    shouldFail,
    setShouldFail,
    reload: () => void query.refetch(),
  }
}

const MenuContext = createContext<MenuApi | null>(null)

export function MenuProvider({ children }: { children: ReactNode }) {
  return <MenuContext.Provider value={useMenu()}>{children}</MenuContext.Provider>
}

export function useMenuContext(): MenuApi {
  const menu = useContext(MenuContext)
  if (!menu) throw new Error('useMenuContext must be used inside <MenuProvider>')
  return menu
}
