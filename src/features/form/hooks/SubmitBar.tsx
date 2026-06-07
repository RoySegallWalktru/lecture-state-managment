import { useFormStatus } from 'react-dom'
import { Button } from '../../../shared/ui'
import { useOrderForm } from './FormContext'

// Propless: the submit button is a real <form> submit, and useFormStatus() reports
// the pending state of that form — no status field threaded through anything.
export function SubmitBar() {
  const { errors, reset } = useOrderForm()
  const { pending } = useFormStatus()
  const invalidCount = Object.keys(errors).length

  return (
    <div className="mt-4 flex items-center gap-3">
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Place order'}
      </Button>
      <Button type="button" variant="ghost" onClick={reset}>
        Reset
      </Button>
      {invalidCount > 0 && <span className="text-xs text-stone-400">{invalidCount} field(s) need attention</span>}
    </div>
  )
}
