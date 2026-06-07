import { EmptyState, ErrorBanner, Spinner } from '../../../shared/ui'
import { MenuItemRow } from '../shared'
import { useMenuStore } from './store'

export function MenuList() {
  const status = useMenuStore((s) => s.status)
  const pizzas = useMenuStore((s) => s.pizzas)
  const error = useMenuStore((s) => s.error)
  const reload = useMenuStore((s) => s.reload)

  if (status === 'loading' || status === 'idle') return <Spinner label="Fetching menu…" />
  if (status === 'error') return <ErrorBanner message={error ?? 'Something went wrong'} onRetry={() => reload()} />
  if (pizzas.length === 0) return <EmptyState>No pizzas on the menu.</EmptyState>

  return (
    <ul>
      {pizzas.map((pizza) => (
        <MenuItemRow key={pizza.id} pizza={pizza} />
      ))}
    </ul>
  )
}
