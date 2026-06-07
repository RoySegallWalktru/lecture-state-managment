import { useState } from 'react'
import { CompareGrid, DemoPanel } from './app/DemoPanel'
import { Toolbar } from './app/Toolbar'
import { FEATURES, type ApproachKey, type FeatureKey } from './registry'

export function App() {
  const [featureKey, setFeatureKey] = useState<FeatureKey>('form')
  const [approach, setApproach] = useState<ApproachKey>('mobx')
  const [compare, setCompare] = useState(false)

  const feature = FEATURES.find((f) => f.key === featureKey) ?? FEATURES[0]

  return (
    <div className="min-h-screen bg-crust/40 text-stone-800">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <h1 className="text-2xl font-black tracking-tight">
            🍕 State Management Showcase
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            One pizza shop, the same feature built three ways — <strong>React Hooks</strong> vs{' '}
            <strong>MobX</strong> vs <strong>Zustand</strong>. Pick a scenario, then compare.
          </p>
        </div>
      </header>

      <div className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-3">
          <Toolbar
            featureKey={featureKey}
            approach={approach}
            compare={compare}
            onFeature={setFeatureKey}
            onApproach={setApproach}
            onCompare={setCompare}
          />
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold">{feature.title}</h2>
          <p className="text-sm text-stone-500">{feature.blurb}</p>
        </div>
        {compare ? <CompareGrid feature={feature} /> : <DemoPanel feature={feature} approach={approach} />}
      </main>
    </div>
  )
}
