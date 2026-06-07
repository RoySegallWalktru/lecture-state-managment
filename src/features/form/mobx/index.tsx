import { observer } from 'mobx-react-lite'
import { useActionState } from 'react'
import { usePlaceOrder } from '../../../shared/query'
import { Card } from '../../../shared/ui'
import { SubmittedCard } from '../shared'
import { Fields } from './Fields'
import { FormStoreProvider, useFormStore } from './FormStoreContext'
import { SubmitBar } from './SubmitBar'

const FormBody = observer(function FormBody() {
  const store = useFormStore()
  const order = usePlaceOrder()

  const [, submitAction] = useActionState(async (_prev: null, _formData: FormData) => {
    if (!store.isValid) {
      store.touchAll()
      return null
    }
    try {
      await order.mutateAsync({ ...store.values }) // snapshot the observable values
    } catch {
      /* surfaced via order.isError */
    }
    return null
  }, null)

  if (order.isSuccess && order.data) {
    return <SubmittedCard values={order.data.values} onReset={() => { order.reset(); store.reset() }} />
  }

  return (
    <form action={submitAction} noValidate>
      <Fields />
      <SubmitBar />
    </form>
  )
})

export default function FormMobx() {
  return (
    <Card title="Delivery details" subtitle="MobX store via Context; submit via useActionState + a TSQ mutation">
      <FormStoreProvider>
        <FormBody />
      </FormStoreProvider>
    </Card>
  )
}
