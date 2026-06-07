import type { ComponentType } from 'react'

import FetchHooks from './features/fetch/hooks'
import FetchMobx from './features/fetch/mobx'
import FetchZustand from './features/fetch/zustand'
import FormHooks from './features/form/hooks'
import FormMobx from './features/form/mobx'
import FormZustand from './features/form/zustand'
import PizzaHooks from './features/pizza/hooks'
import PizzaMobx from './features/pizza/mobx'
import PizzaZustand from './features/pizza/zustand'

// The registry is the single source of truth the app shell renders from. Each
// feature lists its three implementations plus a one-line "what to notice" note.

export type ApproachKey = 'hooks' | 'mobx' | 'zustand'
export type FeatureKey = 'form' | 'fetch' | 'pizza'

export const APPROACHES: ApproachKey[] = ['hooks', 'mobx', 'zustand']

export const APPROACH_LABELS: Record<ApproachKey, string> = {
  hooks: 'React Hooks',
  mobx: 'MobX',
  zustand: 'Zustand',
}

export interface DemoEntry {
  Component: ComponentType
  file: string
  note: string
}

export interface FeatureEntry {
  key: FeatureKey
  title: string
  blurb: string
  demos: Record<ApproachKey, DemoEntry>
}

export const FEATURES: FeatureEntry[] = [
  {
    key: 'form',
    title: 'Order Form',
    blurb: 'Controlled inputs, derived validation, touched-state, and an async submit.',
    demos: {
      hooks: {
        Component: FormHooks,
        file: 'features/form/hooks',
        note: 'useReducer holds FIELD state; Context shares it propless; errors derived in useMemo. Submit is a React 19 useActionState action calling a TanStack Query mutation — useFormStatus drives pending, so there is no status field.',
      },
      mobx: {
        Component: FormMobx,
        file: 'features/form/mobx',
        note: 'A class + makeAutoObservable holds field state (getters are cached computeds), shared via Context to observer children. Submit is useActionState + a TSQ mutation; useFormStatus drives the pending UI.',
      },
      zustand: {
        Component: FormZustand,
        file: 'features/form/zustand',
        note: 'A single module hook for field state — no Provider. Submit is useActionState + a TSQ mutation. A primitive selector keeps the submit bar cheap (returning an OBJECT here would re-render every render unless wrapped in useShallow — the selector footgun).',
      },
    },
  },
  {
    key: 'fetch',
    title: 'Data Fetching',
    blurb: 'The async state machine: idle → loading → success / error, with reload and a forced failure.',
    demos: {
      hooks: {
        Component: FetchHooks,
        file: 'features/fetch/hooks',
        note: 'No hand-rolled async at all: TanStack Query owns loading/error/refetch (and cancels in-flight requests via its signal). The Context just exposes the query — the useState/useRef/AbortController machine is gone.',
      },
      mobx: {
        Component: FetchMobx,
        file: 'features/fetch/mobx',
        note: 'TanStack Query fetches; a bridge syncs the result INTO a MobX store, which is all the components read. Because the await lives in TSQ (not the store), the classic runInAction gotcha disappears.',
      },
      zustand: {
        Component: FetchZustand,
        file: 'features/fetch/zustand',
        note: 'TanStack Query fetches; a render-only bridge syncs the result INTO a Zustand store. Components select status/pizzas/error independently. (Note: the menu now lives in both the TSQ cache and the store — a deliberate "feed the store" demo.)',
      },
    },
  },
  {
    key: 'pizza',
    title: 'Pizza Cart',
    blurb: 'Five levels deep: lines → halves (left/right) → sauce + toppings[] → an "extra" flag, plus global "on every pizza" toppings and a live total.',
    demos: {
      hooks: {
        Component: PizzaHooks,
        file: 'features/pizza/hooks',
        note: 'useReducer with hand-written immutable updates. Flipping a topping’s “extra” flag rebuilds five layers by hand — the spread pyramid in cartReducer.ts. (The menu & topping catalogue are server data via TanStack Query; the cart store holds only selections.)',
      },
      mobx: {
        Component: PizzaMobx,
        file: 'features/pizza/mobx',
        note: 'Two levels of nested observable classes — a line owns two HalfModels. Mutate the deepest leaf directly (half.toggleExtra(id)) and the cached total recomputes. Where MobX shines. (Catalogue comes from TanStack Query.)',
      },
      zustand: {
        Component: PizzaZustand,
        file: 'features/pizza/zustand',
        note: 'Immer middleware: even the 5-level update is one line on a draft (topping.extra = !topping.extra), while state stays an immutable snapshot. Totals are selectors. (Catalogue comes from TanStack Query.)',
      },
    },
  },
]
