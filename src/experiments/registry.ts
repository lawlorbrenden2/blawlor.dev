import { lazy } from 'react'
import type { ExperimentManifest } from './types'

export const experiments: readonly ExperimentManifest[] = [
  {
    id: 'demo-counter',
    slug: 'demo-counter',
    title: 'The humble counter',
    tagline: 'A small interaction. A deliberate architecture. Take the first experiment for a spin.',
    tags: ['TypeScript', 'Headless MVVM', 'Demo'],
    engineeringNotes: [
      'The engine is pure TypeScript: a reducer owns increment, decrement, and reset transitions without importing React.',
      'A thin ViewModel hook connects the engine to React. The view only receives data and forwards input through callbacks.',
      'This manifest powers both the home card and the experiment route. React.lazy keeps the counter implementation out of the initial hub bundle.',
      'Vitest exercises every engine transition, including negative counts and reset behavior. This minimal counter proves the plugin contract before larger experiments arrive.',
    ],
    component: lazy(() => import('./demo-counter/DemoCounter')),
  },
]

export function getExperiment(slug: string | undefined) {
  return experiments.find((experiment) => experiment.slug === slug)
}