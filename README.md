# 🍕 State Management Showcase — Hooks vs MobX vs Zustand

One pizza shop, **three realistic scenarios**, each built **three ways**. The data
model and UI are identical across implementations — the *only* thing that changes
is how state is stored, mutated, and made reactive. That makes the trade-offs easy
to see side by side.

> Built as a companion to the "State Management: A History of Pain" lecture.

**Cross-cutting layers (not a 4th column):** every server read/write goes through
**TanStack Query**, and forms submit through React 19's **`useActionState`**. The three
state libraries hold *client* state only — TSQ feeds the fetch stores, and the pizza
catalogue is fetched once and shared across all three demos.

## Run it

```bash
npm install      # already done if you cloned with node_modules
npm run dev      # open the printed localhost URL
npm test         # 50 unit + component tests (Vitest)
npm run build    # type-check + production bundle
npm run typecheck
```

Pick a **scenario** and an **approach** in the toolbar, or tick **“Compare all
three”** to see Hooks, MobX, and Zustand next to each other.

## The three scenarios

| # | Scenario | What it stresses |
|---|----------|------------------|
| 1 | **Order Form** | Controlled inputs, derived validation, `touched` state, async submit |
| 2 | **Data Fetching** | The `idle → loading → success / error` state machine, reload, abort |
| 3 | **Pizza Cart** | **5-level nested** state: lines → halves (left/right) → { sauce, toppings[] → an “extra” flag }, plus global “on every pizza” toppings and a live total |

## The three approaches

| | **React Hooks** | **MobX** | **Zustand** |
|---|---|---|---|
| Store | `useReducer` / `useState` | `class` + `makeAutoObservable` | `create()` (+ `immer` for nested) |
| Sharing | **Context** (no prop-drilling) | the store **passed via Context** to `observer` children | a module hook + **selectors** (no Provider) |
| Reactivity | re-render on state change | fine-grained, automatic tracking | per-selector subscription |
| Derived values | `useMemo` | `get` → cached **computed** | selector function |
| Server data | **TanStack Query** → Context | **TanStack Query** → store (no `runInAction`) | **TanStack Query** → store |
| Nested writes | manual immutable spreading 😖 | mutate in place 😎 | mutate an Immer draft 🙂 |

> Server reads/writes are **TanStack Query** in every implementation (one shared dependency);
> forms submit through **`useActionState`** + a TSQ mutation. What differs is only how each
> approach holds the resulting *client* state.

Each large component is split into small pieces (≤100 lines) that pull state from
Context/store rather than receiving it through a chain of props — see
`src/features/*/`.

## Teaching moments baked into the code

- **`src/features/pizza/hooks/cartReducer.ts`** — flipping one topping’s `extra`
  flag rebuilds five layers by hand (lines → line → halves → side → toppings →
  topping). That spread pyramid is the pain that motivates everything else.
- **`src/features/pizza/mobx/CartStore.ts`** — two levels of nested observable
  classes: a `CartLineModel` owns two `HalfModel`s. Mutate the deepest leaf
  directly (`half.toggleExtra(id)`); the total is a cached `computed`.
- **`src/features/pizza/zustand/store.ts`** — the Immer middleware makes the same
  5-level update a one-liner on a draft (`topping.extra = !topping.extra`) while
  keeping immutable snapshots.
- **`src/shared/query.ts`** — the single server-cache layer. `useMenuQuery` /
  `useToppingsQuery` / `usePlaceOrder` are the only things that touch the network; all
  nine implementations consume them. The fetch stores are *fed* by TSQ (`applyQuery`),
  so there's no MobX `runInAction`-after-`await` gotcha here — the await never lives in the store.
- **`src/features/form/*/index.tsx`** — submit is a React 19 `useActionState` action
  that runs the `placeOrder` mutation; `useFormStatus()` hands child components the
  pending state with no prop-drilling and no `status` field in any store.
- **`src/features/form/zustand/SubmitBar.tsx`** — a *primitive* selector
  (`s => Object.keys(...).length`) so the bar re-renders only when the error
  **count** changes. The flip side is Zustand's selector **footgun**: return an
  *object* there instead and it re-renders every render (new reference each time)
  unless you remember `useShallow`. The intuitive "grab the store and destructure"
  move is exactly the wrong one — a real cost the cheat-sheet below reflects.
- **MobX + Context** (`*StoreContext.tsx`) — the pattern you specifically wanted:
  create the store once, hand it to the tree through Context, and let `observer`
  children read exactly the fields they use.

## The verdict — which one is “correct”?

There is no single winner; the right tool depends on the **shape of the state**.
Here’s the honest call from building all nine:

### Scenario 1 — Form → **Hooks + `useActionState`**
A self-contained form is local state. `useReducer` + Context needs no dependency and
is trivial to test, and React 19's `useActionState` + `useFormStatus` own the
submit/pending lifecycle for *all three* — so MobX/Zustand add nothing for the
submission itself. Reach for a store only when the form's *data* is shared far outside
the form. The server write is a TanStack Query mutation regardless of approach.

### Scenario 2 — Fetching → **TanStack Query, decisively**
Fetching is a *caching* problem, not a state-storage one. TanStack Query gives you
caching, dedupe, refetch, abort, and stale handling that none of the three stores
provide. In this repo all three fetch through TSQ and merely *integrate* the result —
and you can feel how little the store contributes: each one is just "TSQ fetches, the
store mirrors it," and the Hooks version needs no `useState`/`useRef`/`AbortController`
machine at all. The honest takeaway: don't pick a general store for server data — use a
query library, and let the store hold only what's genuinely client state.

### Scenario 3 — Deeply nested cart → **MobX wins (your instinct was right)**
This is exactly what MobX is built for. Mutating nested observables in place plus
auto-cached computeds eliminates the immutable-update tax entirely, and the code is
the shortest and most readable of the three. **Zustand + Immer is a very close
second** and a lighter dependency. Hand-rolled `useReducer` is clearly the most
painful — correct, but verbose and error-prone as nesting grows.

### Overall recommendation

Worth noticing: **Zustand takes no crown in any of the three scenarios** — it's the easiest
to *write*, but the use-cases go to Hooks + `useActionState`, TanStack Query, and MobX. And
**MobX wins harder the more complex and nested the state gets**, because its per-Provider
instances stay scoped and flat-cost while Zustand's global singleton invites leaks.

- **Server data** → **TanStack Query** (the layer under every scenario).
- **Local/leaf state + form submission** → Hooks + `useActionState`.
- **Rich, deeply nested, highly-derived domain models** (editors, builders, carts,
  spreadsheets) → **MobX** is the most ergonomic and stays clean as complexity grows —
  and it does it with **one** dependency that mutates nested state natively.
- **Simple, genuinely app-global flat state** (auth, theme, flags) → **Zustand** is light
  (~1 KB) and Provider-free. But mind **three costs** that compound as the app grows: it
  needs **Immer** (a second dependency) to match MobX on nested writes; its **selector
  model is a footgun** (destructuring the store or returning an object re-renders too much
  unless you reach for `useShallow`); and `create()` is **global by default** — a module
  singleton that leaks across tests (note the `beforeEach` resets here), SSR requests, and
  repeated mounts unless you adopt a store-factory + Context. MobX here is
  `useState(() => new Store())` **per Provider**, so each subtree is naturally scoped, the
  tests need no reset, and `store.x` access matches how people think. And be skeptical of the
  "simple" label itself: keeping state simple is *hard*, UIs accrete complexity, and a
  simple-that-doesn't-scale choice gets **worked around** (more stores, `useShallow`, Immer,
  scoping) rather than kept simple — so reserve Zustand for state you're confident is
  *terminal*, and bet on what scales for anything in the evolving domain.

So there's no single default: **match the tool to where the state is *heading*, not just
where it sits today.** TanStack Query for server data, Hooks + `useActionState` for the
small and local, MobX for rich nested domains that will grow, and Zustand only for state
you can honestly say will *stay* simple.

## Trade-off cheat-sheet

| | Hooks | MobX | Zustand |
|---|---|---|---|
| Dependencies (supply-chain) | **0** (built in) | **1** (`mobx`) | **2** (`zustand` + `immer` for nesting) |
| Bundle cost | 0 | ~16 KB | ~1 KB (+ Immer) |
| Boilerplate | low → high with nesting | low | very low |
| Nested updates | painful | effortless (native) | easy (needs Immer) |
| Re-render control | manual (`memo`, split) | automatic, fine-grained | per-selector — easy to get wrong (`useShallow`) |
| Learning curve | none | medium (reactivity model) | tiny API, but the **selector footgun** bites |
| Testability | render/hook tests (pure reducer is best) | plain class — test directly | `getState()` — test directly |

*Server reads/writes are **TanStack Query** in every approach (one shared dependency, ~12 KB); forms submit via **`useActionState`**. Count those once, on top of the per-approach deps above.*

## Project layout

```
src/
  shared/        types, seed data, mock API, pricing math, validation, Tailwind UI primitives
  app/           the showcase shell (toolbar, demo panel, compare grid)
  registry.tsx   single source of truth: feature × approach + "what to notice" notes
  features/
    form/
      hooks/ mobx/FormStore.test.ts  zustand/store.test.ts
      form.ui.test.tsx               # cross-implementation UI parity test
    fetch/
      hooks/ mobx/MenuStore.test.ts  zustand/store.test.ts
      fetch.ui.test.tsx
    pizza/
      hooks/cartReducer.ts + cartReducer.test.ts   # the half-&-half reducer
      hooks/HalfEditor.tsx   mobx/CartStore.test.ts (nested classes)   zustand/store.test.ts
      pizza.ui.test.tsx
```

**Where the tests live:**
- **Store logic** sits *next to each store* — `mobx/FormStore.test.ts`,
  `zustand/store.test.ts`, `pizza/hooks/cartReducer.test.ts` (the pure reducer),
  etc. — so a store and its test are always neighbours.
- **Pure domain logic** → `shared/pricing.test.ts`, `shared/validation.test.ts`.
- **Server-cache layer** → `shared/query.test.tsx`; UI tests render through a
  `QueryClientProvider` via `test/renderWithClient.tsx`.
- **`<feature>.ui.test.tsx`** holds a single `describe.each` that runs the *same*
  scenario against all three implementations, proving they behave identically.

## Stack

React 19 (`useActionState` / `useFormStatus`) · TypeScript · Vite · Tailwind CSS v4 ·
Vitest + Testing Library · **TanStack Query 5** (server cache for every scenario) ·
MobX (`makeAutoObservable` + `mobx-react-lite`) · Zustand 5 (+ Immer).
