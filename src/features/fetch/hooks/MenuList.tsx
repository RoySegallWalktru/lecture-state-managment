import { EmptyState, ErrorBanner, Spinner } from '../../../shared/ui'
import { MenuItemRow } from '../shared'
import { useMenuContext } from './MenuContext'

export function MenuList() {
  const { status, pizzas, error, reload } = useMenuContext()

  if (status === 'loading' || status === 'idle') return <Spinner label="Fetching menu…" />
  if (status === 'error') return <ErrorBanner message={error ?? 'Something went wrong'} onRetry={reload} />
  if (pizzas.length === 0) return <EmptyState>No pizzas on the menu.</EmptyState>

  return (
    <ul>
      {pizzas.map((pizza) => (
        <MenuItemRow key={pizza.id} pizza={pizza} />
      ))}
    </ul>
  )
}
