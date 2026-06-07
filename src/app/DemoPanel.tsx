import { APPROACHES, APPROACH_LABELS, type ApproachKey, type FeatureEntry } from '../registry'

// Renders one implementation: a header (approach + source path), the "what to
// notice" note, then the live component itself.
export function DemoPanel({ feature, approach }: { feature: FeatureEntry; approach: ApproachKey }) {
  const demo = feature.demos[approach]
  const Component = demo.Component
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold tracking-wide text-stone-700 uppercase">{APPROACH_LABELS[approach]}</h2>
        <code className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-500">src/{demo.file}</code>
      </div>
      <p className="text-xs leading-relaxed text-stone-500">{demo.note}</p>
      <Component />
    </div>
  )
}

// The side-by-side view: all three approaches of one feature at once.
export function CompareGrid({ feature }: { feature: FeatureEntry }) {
  return (
    <div className="grid gap-6 xl:grid-cols-3">
      {APPROACHES.map((approach) => (
        <DemoPanel key={approach} feature={feature} approach={approach} />
      ))}
    </div>
  )
}
