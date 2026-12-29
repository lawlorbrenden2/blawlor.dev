import { Link } from 'react-router-dom'
import { ExperimentCard } from '../components/ExperimentCard'
import { experiments } from '../experiments/registry'

export function HomePage() {
  return (
    <>
      <section className="pb-16 pt-4 sm:pb-24 sm:pt-8">
        <p className="eyebrow mb-6"><span className="mr-2 text-accent" aria-hidden="true">●</span>Developer portfolio & playground</p>
        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.12] tracking-[-0.05em] sm:text-7xl">Ideas into code.<br /><span className="text-accent">Code into something</span><br />you can play with.</h1>
        <p className="prose-copy mt-7 max-w-xl">A small corner of the internet for interactive experiments, thoughtful engineering, and learning by building.</p>
        <Link to="/about" className="text-link mt-6 inline-block text-sm font-semibold">A little about me <span aria-hidden="true">↗</span></Link>
      </section>
      <section aria-labelledby="experiments-heading">
        <div className="mb-6 flex items-end justify-between gap-4 border-t border-line pt-8">
          <h2 id="experiments-heading" className="text-2xl font-bold tracking-tight">The experiments</h2>
          <span className="font-mono text-xs text-muted">{String(experiments.length).padStart(2, '0')} / live</span>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experiments.map((experiment, index) => <ExperimentCard key={experiment.id} experiment={experiment} index={index} />)}
        </div>
        <p className="mt-6 font-mono text-xs text-muted">Small beginnings. More experiments to come.</p>
      </section>
    </>
  )
}