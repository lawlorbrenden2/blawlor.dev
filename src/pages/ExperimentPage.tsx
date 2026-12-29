import { Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EngineeringDrawer } from '../components/EngineeringDrawer'
import { getExperiment } from '../experiments/registry'
import { NotFoundPage } from './NotFoundPage'

export function ExperimentPage() {
  const { slug } = useParams<{ slug: string }>()
  const experiment = getExperiment(slug)
  if (!experiment) return <NotFoundPage />
  const Experiment = experiment.component

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/" className="text-link font-mono text-xs text-muted">← All experiments</Link>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl">{experiment.title}</h1>
      <p className="prose-copy mb-8 mt-4">{experiment.tagline}</p>
      <Suspense key={experiment.id} fallback={<p role="status" className="rounded-2xl border border-line bg-surface p-12 text-center text-muted">Loading experiment…</p>}>
        <Experiment />
      </Suspense>
      <EngineeringDrawer key={experiment.id} notes={experiment.engineeringNotes} />
    </div>
  )
}