import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import type { OrderForm, OrderFormErrors, OrderFormField } from '../../../shared/types'
import { EMPTY_ORDER_FORM, validateOrderForm } from '../../../shared/validation'

// The hooks approach: a useReducer holds the FIELD state, and a Context hands the
// resulting API to any child WITHOUT prop-drilling. Errors are *derived* with
// useMemo (never stored), and which errors are visible depends on `touched`.
//
// Submission no longer lives here — `useActionState` + a TanStack Query mutation own
// the submit/pending/result lifecycle (see index.tsx). The store is now purely the
// editable field state.

interface State {
  values: OrderForm
  touched: Partial<Record<OrderFormField, boolean>>
}

type Action =
  | { type: 'change'; field: OrderFormField; value: string }
  | { type: 'blur'; field: OrderFormField }
  | { type: 'touchAll' }
  | { type: 'reset' }

const INITIAL: State = { values: EMPTY_ORDER_FORM, touched: {} }
const ALL_TOUCHED = { name: true, email: true, phone: true, address: true, deliveryTime: true, notes: true }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'change':
      // Computed key + a union field (deliveryTime) needs one cast here.
      return { ...state, values: { ...state.values, [action.field]: action.value } as OrderForm }
    case 'blur':
      return { ...state, touched: { ...state.touched, [action.field]: true } }
    case 'touchAll':
      return { ...state, touched: ALL_TOUCHED }
    case 'reset':
      return INITIAL
  }
}

export interface FormApi {
  values: OrderForm
  errors: OrderFormErrors
  errorFor: (field: OrderFormField) => string | undefined
  setField: <K extends OrderFormField>(field: K, value: OrderForm[K]) => void
  blur: (field: OrderFormField) => void
  touchAll: () => void
  reset: () => void
}

const FormContext = createContext<FormApi | null>(null)

export function useOrderForm(): FormApi {
  const api = useContext(FormContext)
  if (!api) throw new Error('useOrderForm must be used inside <OrderFormProvider>')
  return api
}

export function OrderFormProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL)
  const errors = useMemo(() => validateOrderForm(state.values), [state.values])

  const api = useMemo<FormApi>(
    () => ({
      values: state.values,
      errors,
      errorFor: (field) => (state.touched[field] ? errors[field] : undefined),
      setField: (field, value) => dispatch({ type: 'change', field, value }),
      blur: (field) => dispatch({ type: 'blur', field }),
      touchAll: () => dispatch({ type: 'touchAll' }),
      reset: () => dispatch({ type: 'reset' }),
    }),
    [state.values, state.touched, errors],
  )

  return <FormContext.Provider value={api}>{children}</FormContext.Provider>
}
