import { makeAutoObservable } from 'mobx'
import type { Pizza, RequestStatus } from '../../../shared/types'

// The store no longer fetches — TanStack Query does. The store just HOLDS the server
// data TSQ hands it (plus the client-only `shouldFail` toggle), so components keep
// reading everything from one MobX object. Because the network call now lives in TSQ,
// the old `runInAction`-after-await gotcha disappears entirely.
export class MenuStore {
  status: RequestStatus = 'loading'
  pizzas: Pizza[] = []
  error?: string
  shouldFail = false
  // Plain field (not observable): the TSQ bridge binds refetch here so `reload()`
  // stays a store method components can call without knowing about the query. It's
  // assigned AFTER makeAutoObservable so MobX leaves it an ordinary property.
  private refetch: () => void

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true })
    this.refetch = () => {}
  }

  setShouldFail(value: boolean) {
    this.shouldFail = value
  }

  /** Mirror the latest query state into the store (called from the TSQ bridge). */
  applyQuery(status: RequestStatus, pizzas: Pizza[], error?: string) {
    this.status = status
    this.pizzas = pizzas
    this.error = error
  }

  bindReload(refetch: () => void) {
    this.refetch = refetch
  }

  reload() {
    this.refetch()
  }
}
