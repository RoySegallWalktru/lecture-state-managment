import { Card } from '../../../shared/ui'
import { MenuProvider } from './MenuContext'
import { MenuList } from './MenuList'
import { MenuToolbar } from './MenuToolbar'

export default function FetchHooks() {
  return (
    <Card title="Live menu" subtitle="TanStack Query (no useState/Effect/AbortController), shared via Context">
      <MenuProvider>
        <MenuToolbar />
        <MenuList />
      </MenuProvider>
    </Card>
  )
}
