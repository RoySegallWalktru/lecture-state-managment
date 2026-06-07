import { MENU, TOPPINGS } from './data'
import type { OrderForm, Pizza, Topping } from './types'

/** A cancellable delay so AbortController actually means something in the demo. */
function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'))
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}

export interface FetchOptions {
  signal?: AbortSignal
  /** Force a simulated server error, to exercise the error branch in the demo. */
  shouldFail?: boolean
  /** Override the artificial latency (ms). Tests pass 0. */
  latency?: number
}

/** Pretend to GET /api/menu. Resolves after a short delay, or rejects on demand. */
export async function fetchMenu({ signal, shouldFail = false, latency = 700 }: FetchOptions = {}): Promise<
  Pizza[]
> {
  await delay(latency, signal)
  if (shouldFail) throw new Error('Kitchen is on fire 🔥 (simulated 500)')
  return structuredClone(MENU)
}

/** Pretend to GET /api/toppings. */
export async function fetchToppings({ signal, shouldFail = false, latency = 400 }: FetchOptions = {}): Promise<
  Topping[]
> {
  await delay(latency, signal)
  if (shouldFail) throw new Error('Topping fridge is empty 🧊 (simulated 500)')
  return structuredClone(TOPPINGS)
}

export interface PlacedOrder {
  id: string
  values: OrderForm
}

/** Pretend to POST /api/orders. The form's server write — exercised as a real
 *  TanStack Query mutation rather than a fake setTimeout. */
export async function placeOrder(values: OrderForm, { signal, shouldFail = false, latency = 600 }: FetchOptions = {}): Promise<PlacedOrder> {
  await delay(latency, signal)
  if (shouldFail) throw new Error('Could not reach the kitchen 📵 (simulated 500)')
  return { id: `order-${values.name.toLowerCase().replace(/\s+/g, '-')}`, values }
}
