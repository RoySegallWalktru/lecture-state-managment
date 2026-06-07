import { useActionState } from 'react'
import { usePlaceOrder } from '../../../shared/query'
import { Card } from '../../../shared/ui'
import { isFormValid } from '../../../shared/validation'
import { SubmittedCard } from '../shared'
import { Fields } from './Fields'
import { OrderFormProvider, useOrderForm } from './FormContext'
import { SubmitBar } from './SubmitBar'

// Submission is a React 19 form action: useActionState owns the lifecycle and the
// server write is a TanStack Query mutation. The store keeps only field state, so the
// concerns are cleanly split — field state (useReducer), submit (useActionState),
// server write + cached result (the mutation).
function FormBody() {
  const { values, reset, touchAll } = useOrderForm()
  const order = usePlaceOrder()

  const [, submitAction] = useActionState(async (_prev: null, _formData: FormData) => {
    if (!isFormValid(values)) {
      touchAll() // reveal every error, exactly like the old invalid-submit path
      return null
    }
    try {
      await order.mutateAsync(values)
    } catch {
      /* surfaced via order.isError if we ever wire a failure toggle */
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

export default function FormHooks() {
  return (
    <Card title="Delivery details" subtitle="useReducer + Context; submit via useActionState + a TSQ mutation">
      <OrderFormProvider>
        <FormBody />
      </OrderFormProvider>
    </Card>
  )
}
