import { useFormStatus } from 'react-dom'
import { Button } from '../../../shared/ui'
import { validateOrderForm } from '../../../shared/validation'
import { useFormStore } from './store'

export function SubmitBar() {
  const reset = useFormStore((s) => s.reset)
  // A selector that returns a primitive: this re-renders only when the error COUNT
  // changes, not on every keystroke. (Handy — but note the selector footgun: returning
  // an OBJECT here instead would re-render every render unless wrapped in useShallow.)
  const invalidCount = useFormStore((s) => Object.keys(validateOrderForm(s.values)).length)
  const { pending } = useFormStatus()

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
