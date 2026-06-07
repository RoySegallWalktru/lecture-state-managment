import { QueryClient, useMutation, useQuery } from '@tanstack/react-query'
import { fetchMenu, fetchToppings, placeOrder } from './api'
import type { OrderForm, Pizza, RequestStatus, Topping } from './types'

// ★ The server-cache layer ★
// TanStack Query owns EVERY server read/write in the app. The three state libraries
// (Hooks / MobX / Zustand) never fetch — they consume what lands here. This is the
// honest answer to "scenario 2": fetching is a caching problem, not a state-storage
// problem, so it gets its own purpose-built tool that all three approaches share.

export const queryClient = new QueryClient({
  defaultOptions: {
    // retry:false keeps the "Force error" demo instant; staleTime lets the pizza
    // catalogue be reused across all three implementations without refetching.
    queries: { retry: false, staleTime: 30_000 },
  },
})

// Namespaced keys. The pizza catalogue is shared (one fetch dedupes across all three
// pizza demos — a TSQ selling point); the fetch scenario namespaces per approach so
// toggling "Force error" in one demo doesn't disturb the others.
export const menuKeys = {
  all: ['menu'] as const,
  scope: (scope: string) => ['menu', scope] as const,
}
export const toppingsKeys = {
  all: ['toppings'] as const,
}

/** GET /api/menu through the cache. `shouldFail` is read at fetch time so the
 *  "Force error then Reload" flow works without putting it in the key. */
export function useMenuQuery({ scope = 'catalog', shouldFail = false }: { scope?: string; shouldFail?: boolean } = {}) {
  return useQuery<Pizza[]>({
    queryKey: menuKeys.scope(scope),
    queryFn: ({ signal }) => fetchMenu({ signal, shouldFail }),
  })
}

/** GET /api/toppings through the cache — the topping catalogue for the pizza editor. */
export function useToppingsQuery() {
  return useQuery<Topping[]>({
    queryKey: toppingsKeys.all,
    queryFn: ({ signal }) => fetchToppings({ signal }),
  })
}

/** POST /api/orders — the form's server write, as a real mutation. */
export function usePlaceOrder() {
  return useMutation({
    mutationFn: (values: OrderForm) => placeOrder(values),
  })
}

// --- bridge helpers: collapse a TSQ result into the app's RequestStatus shape so
// each store/context maps server state the same way. ---

export function toRequestStatus(q: { isError: boolean; isPending: boolean; isFetching: boolean }): RequestStatus {
  if (q.isError) return 'error'
  if (q.isPending || q.isFetching) return 'loading' // first load OR a refetch in flight
  return 'success'
}

export function queryErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Failed to load menu'
}
