import { Button } from '../../../shared/ui'
import { useMenuStore } from './store'

const STATUS_LABEL: Record<string, string> = {
  idle: 'Idle',
  loading: 'Loading…',
  success: 'Up to date',
  error: 'Failed',
}

export function MenuToolbar() {
  const status = useMenuStore((s) => s.status)
  const shouldFail = useMenuStore((s) => s.shouldFail)
  const setShouldFail = useMenuStore((s) => s.setShouldFail)
  const reload = useMenuStore((s) => s.reload)

  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <Button onClick={() => reload()} disabled={status === 'loading'}>
        {status === 'loading' ? 'Loading…' : 'Reload'}
      </Button>
      <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-600">
        <input type="checkbox" checked={shouldFail} onChange={(e) => setShouldFail(e.target.checked)} className="accent-tomato" />
        Force error
      </label>
      <span className="ml-auto text-xs text-stone-400">{STATUS_LABEL[status]}</span>
    </div>
  )
}
