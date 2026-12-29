interface DemoCounterViewProps {
  count: number
  onIncrement: () => void
  onDecrement: () => void
  onReset: () => void
}

export function DemoCounterView({ count, onIncrement, onDecrement, onReset }: DemoCounterViewProps) {
  return (
    <section aria-label="Interactive counter" className="rounded-2xl border border-line bg-surface px-6 py-14 text-center sm:py-20">
      <p className="eyebrow">Small beginnings</p>
      <p className="my-8 font-mono text-7xl tabular-nums sm:text-8xl" role="status" aria-live="polite" aria-atomic="true">
        <span className="sr-only">Current count: </span>{count}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="button min-w-14" onClick={onDecrement} aria-label="Decrement count">−</button>
        <button type="button" className="button button-primary min-w-14" onClick={onIncrement} aria-label="Increment count">+</button>
        <button type="button" className="button" onClick={onReset}>Reset</button>
      </div>
      <p className="mt-6 text-sm text-muted">No setup. No stakes. Just a little state.</p>
    </section>
  )
}