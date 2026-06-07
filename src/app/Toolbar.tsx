import type { ReactNode } from 'react'
import { APPROACHES, APPROACH_LABELS, FEATURES, type ApproachKey, type FeatureKey } from '../registry'

function Tab({ active, disabled, onClick, children }: {
  active: boolean
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition disabled:opacity-40 ${
        active ? 'bg-tomato text-white shadow-sm' : 'bg-white text-stone-600 ring-1 ring-stone-300 hover:bg-stone-50'
      }`}
    >
      {children}
    </button>
  )
}

export function Toolbar({ featureKey, approach, compare, onFeature, onApproach, onCompare }: {
  featureKey: FeatureKey
  approach: ApproachKey
  compare: boolean
  onFeature: (key: FeatureKey) => void
  onApproach: (key: ApproachKey) => void
  onCompare: (value: boolean) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold tracking-wide text-stone-400 uppercase">Scenario</span>
        {FEATURES.map((f) => (
          <Tab key={f.key} active={f.key === featureKey} onClick={() => onFeature(f.key)}>
            {f.title}
          </Tab>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold tracking-wide text-stone-400 uppercase">Approach</span>
        {APPROACHES.map((a) => (
          <Tab key={a} active={!compare && a === approach} disabled={compare} onClick={() => onApproach(a)}>
            {APPROACH_LABELS[a]}
          </Tab>
        ))}
      </div>

      <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-stone-600">
        <input type="checkbox" checked={compare} onChange={(e) => onCompare(e.target.checked)} className="accent-tomato" />
        Compare all three
      </label>
    </div>
  )
}
