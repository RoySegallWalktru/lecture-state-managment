import { useEffect } from 'react'
import { queryErrorMessage, toRequestStatus, useMenuQuery } from '../../../shared/query'
import { Card } from '../../../shared/ui'
import { MenuList } from './MenuList'
import { MenuToolbar } from './MenuToolbar'
import { useMenuStore } from './store'

// The TSQ → Zustand bridge: a render-only component that runs the query, syncs the
// result into the store, and binds `reload` to refetch. It returns null — its whole
// job is to keep the store mirrored to the cache.
function MenuSync() {
  const shouldFail = useMenuStore((s) => s.shouldFail)
  const applyQuery = useMenuStore((s) => s.applyQuery)
  const bindReload = useMenuStore((s) => s.bindReload)
  const query = useMenuQuery({ scope: 'zustand', shouldFail })
  const status = toRequestStatus(query)

  useEffect(() => bindReload(() => void query.refetch()), [bindReload, query.refetch])
  useEffect(() => {
    applyQuery(status, query.data ?? [], query.isError ? queryErrorMessage(query.error) : undefined)
  }, [applyQuery, status, query.data, query.error])

  return null
}

export default function FetchZustand() {
  return (
    <Card title="Live menu" subtitle="TanStack Query feeds a Zustand store — selectors, no Provider">
      <MenuSync />
      <MenuToolbar />
      <MenuList />
    </Card>
  )
}
