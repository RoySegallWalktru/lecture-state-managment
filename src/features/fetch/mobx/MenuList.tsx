import { observer } from 'mobx-react-lite'
import { EmptyState, ErrorBanner, Spinner } from '../../../shared/ui'
import { MenuItemRow } from '../shared'
import { useMenuStore } from './MenuStoreContext'

export const MenuList = observer(function MenuList() {
  const store = useMenuStore()

  if (store.status === 'loading' || store.status === 'idle') return <Spinner label="Fetching menu…" />
  if (store.status === 'error') return <ErrorBanner message={store.error ?? 'Something went wrong'} onRetry={() => store.reload()} />
  if (store.pizzas.length === 0) return <EmptyState>No pizzas on the menu.</EmptyState>

  return (
    <ul>
      {store.pizzas.map((pizza) => (
        <MenuItemRow key={pizza.id} pizza={pizza} />
      ))}
    </ul>
  )
})
