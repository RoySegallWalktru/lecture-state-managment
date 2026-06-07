import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

// Dumb, presentational Tailwind primitives. They hold NO state and know nothing
// about hooks / mobx / zustand — they just render. Every feature reuses them so
// each approach's file stays focused on the state logic being compared.

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

type ButtonVariant = 'primary' | 'ghost' | 'danger'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: { variant?: ButtonVariant } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40'
  const styles: Record<ButtonVariant, string> = {
    primary: 'bg-tomato text-white hover:brightness-110',
    ghost: 'bg-white text-stone-700 ring-1 ring-stone-300 hover:bg-stone-50',
    danger: 'bg-white text-red-600 ring-1 ring-red-200 hover:bg-red-50',
  }
  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />
}

export function Card({
  title,
  subtitle,
  actions,
  children,
  className = '',
}: {
  title?: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 ${className}`}>
      {(title || subtitle || actions) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-base font-bold text-stone-800">{title}</h3>}
            {subtitle && <p className="text-sm text-stone-500">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}

export function TextField({
  label,
  value,
  onChange,
  error,
  className = '',
  ...rest
}: {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-stone-700">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${
          error ? 'border-red-400 focus:ring-red-200' : 'border-stone-300 focus:ring-tomato/30'
        }`}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export function TextArea({
  label,
  value,
  onChange,
  ...rest
}: {
  label: string
  value: string
  onChange: (value: string) => void
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-tomato/30"
        rows={2}
        {...rest}
      />
    </label>
  )
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  ...rest
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange'>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-stone-700">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-tomato/30"
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-stone-500" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-stone-300 border-t-tomato" />
      <span className="text-sm">{label}</span>
    </div>
  )
}

export function Price({ amount, className = '' }: { amount: number; className?: string }) {
  return <span className={`tabular-nums ${className}`}>{formatPrice(amount)}</span>
}

export function TogglePill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1 text-xs font-medium ring-1 transition ${
        active ? 'bg-basil text-white ring-basil' : 'bg-white text-stone-600 ring-stone-300 hover:bg-stone-50'
      }`}
    >
      {children}
    </button>
  )
}

export function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  min = 1,
}: {
  value: number
  onIncrement: () => void
  onDecrement: () => void
  min?: number
}) {
  return (
    <div className="inline-flex items-center rounded-lg ring-1 ring-stone-300">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={onDecrement}
        disabled={value <= min}
        className="px-2 py-1 text-stone-600 disabled:opacity-30"
      >
        −
      </button>
      <span aria-label="Quantity" className="w-8 text-center text-sm tabular-nums">
        {value}
      </span>
      <button type="button" aria-label="Increase quantity" onClick={onIncrement} className="px-2 py-1 text-stone-600">
        +
      </button>
    </div>
  )
}

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200"
    >
      <span>{message}</span>
      {onRetry && (
        <Button variant="danger" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  )
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-stone-300 p-6 text-center text-sm text-stone-400">
      {children}
    </p>
  )
}
