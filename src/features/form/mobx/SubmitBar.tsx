import { observer } from 'mobx-react-lite'
import { useFormStatus } from 'react-dom'
import { Button } from '../../../shared/ui'
import { useFormStore } from './FormStoreContext'

export const SubmitBar = observer(function SubmitBar() {
  const store = useFormStore()
  const { pending } = useFormStatus()
  const invalidCount = Object.keys(store.errors).length

  return (
    <div className="mt-4 flex items-center gap-3">
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Place order'}
      </Button>
      <Button type="button" variant="ghost" onClick={() => store.reset()}>
        Reset
      </Button>
      {invalidCount > 0 && <span className="text-xs text-stone-400">{invalidCount} field(s) need attention</span>}
    </div>
  )
})
