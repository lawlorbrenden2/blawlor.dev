import type { ComponentType, LazyExoticComponent } from 'react'

export interface ExperimentManifest {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly tagline: string
  readonly tags: readonly string[]
  readonly engineeringNotes: readonly string[]
  readonly component: LazyExoticComponent<ComponentType>
}