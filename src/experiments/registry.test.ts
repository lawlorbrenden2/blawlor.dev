import { describe, expect, it } from 'vitest'
import { experiments, getExperiment } from './registry'

describe('experiment registry', () => {
  it('has unique identifiers and URL-safe slugs', () => {
    expect(new Set(experiments.map(({ id }) => id)).size).toBe(experiments.length)
    expect(new Set(experiments.map(({ slug }) => slug)).size).toBe(experiments.length)
    for (const experiment of experiments) {
      expect(experiment.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(experiment.title.length).toBeGreaterThan(0)
      expect(experiment.engineeringNotes.length).toBeGreaterThan(0)
      expect(experiment.component).toBeDefined()
    }
  })
  it('resolves registered experiments and rejects unknown slugs', () => {
    expect(getExperiment('demo-counter')).toBe(experiments[0])
    expect(getExperiment('missing')).toBeUndefined()
    expect(getExperiment(undefined)).toBeUndefined()
  })
})