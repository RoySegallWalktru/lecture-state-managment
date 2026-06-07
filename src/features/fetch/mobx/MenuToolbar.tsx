import { observer } from 'mobx-react-lite'
import { Button } from '../../../shared/ui'
import { useMenuStore } from './MenuStoreContext'

const STATUS_LABEL: Record<string, string> = {
  idle: 'Idle',
  loading: 'Loading…',
  success: 'Up to date',
  error: 'Failed',
}

export const MenuToolbar = observer(function MenuToolbar() {
  const store = useMenuStore()
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <Button onClick={() => store.reload()} disabled={store.status === 'loading'}>
        {store.status === 'loading' ? 'Loading…' : 'Reload'}
      </Button>
      <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600">
        <input
          type="checkbox"
          checked={store.shouldFail}
          onChange={(e) => store.setShouldFail(e.target.checked)}
          className="accent-tomato"
        />
        Force error
      </label>
      <span className="ml-auto text-xs text-stone-400">{STATUS_LABEL[store.status]}</span>
    </div>
  )
})
