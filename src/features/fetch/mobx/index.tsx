import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { queryErrorMessage, toRequestStatus, useMenuQuery } from '../../../shared/query'
import { Card } from '../../../shared/ui'
import { MenuList } from './MenuList'
import { MenuStoreProvider, useMenuStore } from './MenuStoreContext'
import { MenuToolbar } from './MenuToolbar'

// The TSQ → MobX bridge: this observer runs the query (its key reacts to the store's
// `shouldFail`), then syncs the result into the store and binds `reload` to refetch.
const MenuBody = observer(function MenuBody() {
  const store = useMenuStore()
  const query = useMenuQuery({ scope: 'mobx', shouldFail: store.shouldFail })
  const status = toRequestStatus(query)

  useEffect(() => store.bindReload(() => void query.refetch()), [store, query.refetch])
  useEffect(() => {
    store.applyQuery(status, query.data ?? [], query.isError ? queryErrorMessage(query.error) : undefined)
  }, [store, status, query.data, query.error])

  return (
    <>
      <MenuToolbar />
      <MenuList />
    </>
  )
})

export default function FetchMobx() {
  return (
    <Card title="Live menu" subtitle="TanStack Query feeds a MobX store — no runInAction needed">
      <MenuStoreProvider>
        <MenuBody />
      </MenuStoreProvider>
    </Card>
  )
}
