import { create } from 'zustand'
import type { OrderForm, OrderFormField } from '../../../shared/types'
import { EMPTY_ORDER_FORM } from '../../../shared/validation'

// One module-level hook holding ONLY the editable field state. No Context, no
// Provider — components select exactly the slice they need. Submission moved to
// useActionState + a TanStack Query mutation (see index.tsx), so there's no `status`
// or `submit` here anymore.
interface FormState {
  values: OrderForm
  touched: Partial<Record<OrderFormField, boolean>>
  setField: <K extends OrderFormField>(field: K, value: OrderForm[K]) => void
  blur: (field: OrderFormField) => void
  touchAll: () => void
  reset: () => void
}

const ALL_TOUCHED = { name: true, email: true, phone: true, address: true, deliveryTime: true, notes: true }

export const useFormStore = create<FormState>()((set) => ({
  values: { ...EMPTY_ORDER_FORM },
  touched: {},
  setField: (field, value) => set((s) => ({ values: { ...s.values, [field]: value } })),
  blur: (field) => set((s) => ({ touched: { ...s.touched, [field]: true } })),
  touchAll: () => set({ touched: ALL_TOUCHED }),
  reset: () => set({ values: { ...EMPTY_ORDER_FORM }, touched: {} }),
}))
