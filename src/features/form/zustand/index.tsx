import { useActionState } from 'react'
import { usePlaceOrder } from '../../../shared/query'
import { Card } from '../../../shared/ui'
import { isFormValid } from '../../../shared/validation'
import { SubmittedCard } from '../shared'
import { Fields } from './Fields'
import { SubmitBar } from './SubmitBar'
import { useFormStore } from './store'

// No Provider. The action reads the latest values straight from the store via
// getState() (so this component never re-renders per keystroke), validates, then runs
// the TanStack Query mutation.
function FormBody() {
  const reset = useFormStore((s) => s.reset)
  const touchAll = useFormStore((s) => s.touchAll)
  const order = usePlaceOrder()

  const [, submitAction] = useActionState(async (_prev: null, _formData: FormData) => {
    const values = useFormStore.getState().values
    if (!isFormValid(values)) {
      touchAll()
      return null
    }
    try {
      await order.mutateAsync(values)
    } catch {
      /* surfaced via order.isError */
    }
    return null
  }, null)

  if (order.isSuccess && order.data) {
    return <SubmittedCard values={order.data.values} onReset={() => { order.reset(); reset() }} />
  }

  return (
    <form action={submitAction} noValidate>
      <Fields />
      <SubmitBar />
    </form>
  )
}

export default function FormZustand() {
  return (
    <Card title="Delivery details" subtitle="Zustand store + selectors; submit via useActionState + a TSQ mutation">
      <FormBody />
    </Card>
  )
}
