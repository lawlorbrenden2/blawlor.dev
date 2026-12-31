import { Link } from 'react-router-dom'
import type { ExperimentManifest } from '../experiments/types'

export function ExperimentCard({ experiment, index }: { experiment: ExperimentManifest; index: number }) {
  return (
    <Link to={`/experiments/${experiment.slug}`} className="pointer-events-auto group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-8">
      <div className="mb-12 flex items-center justify-between font-mono text-xs text-muted">
        <span>EXPERIMENT / {String(index + 1).padStart(2, '0')}</span>
        <span className="text-xl text-accent" aria-hidden="true">↗</span>
      </div>
      <h3 className="text-2xl font-bold tracking-tight">{experiment.title}</h3>
      <p className="mb-7 mt-3 text-sm leading-7 text-muted">{experiment.tagline}</p>
      <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
        {experiment.tags.map((tag) => <li key={tag} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-muted">{tag}</li>)}
      </ul>
      <span className="mt-8 text-sm font-semibold text-accent">Launch experiment <span aria-hidden="true">→</span></span>
    </Link>
  )
}