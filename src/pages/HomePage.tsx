import { useState } from 'react'
import { DoodleCanvas } from '../components/DoodleCanvas'
import { DoodleToolbar } from '../components/DoodleToolbar'
import { ExperimentCard } from '../components/ExperimentCard'
import { experiments } from '../experiments/registry'
import { DoodleCanvasEngine } from '../lib/doodleCanvas'
import type { DoodleTool } from '../lib/doodleCanvas'

export function HomePage() {
  const [engine] = useState(() => new DoodleCanvasEngine())
  const [tool, setTool] = useState<DoodleTool>('pencil')

  function selectTool(nextTool: DoodleTool) {
    engine.setTool(nextTool)
    setTool(nextTool)
  }

  return (
    <>
      <DoodleCanvas engine={engine} tool={tool} />
      <div className="pointer-events-none relative z-10">
        <h1 className="mb-12 whitespace-nowrap text-center font-hand text-6xl font-semibold leading-tight sm:mb-16 sm:text-8xl">blawlor<span className="text-accent">.</span>dev</h1>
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
      </div>
      <DoodleToolbar tool={tool} onSelectTool={selectTool} onClear={() => engine.clear()} />
    </>
  )
}