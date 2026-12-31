import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile'
import App from './App'

function renderRoute(path: string) {
  return renderToString(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

describe('hub routes', () => {
  it.each(['/', '/about', '/experiments/demo-counter', '/missing', '/experiments/missing'])('preserves accessible navigation on %s', (path) => {
    const html = renderRoute(path)
    const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]

    expect(header).toBeDefined()
    expect(header).toContain('<nav aria-label="Main navigation"')
    expect(header).toContain('href="/about"')
    expect(header?.match(/<a\b[^>]*href="\/about"[^>]*>/)?.[0]).toContain('font-hand')
    expect(header).toContain('role="switch"')
    expect(header).toContain('aria-label="Dark mode"')
    expect(html).toContain('href="#main-content"')
    expect(html).toContain('Skip to content')

    if (path === '/about') {
      expect(header).toContain('aria-current="page"')
    } else {
      expect(header).not.toContain('aria-current="page"')
    }
  })

  it('keeps the homepage header transparent, in flow, and right-aligned without a brand link', () => {
    const header = renderRoute('/').match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]
    const headerTag = header?.match(/^<header\b[^>]*>/)?.[0]

    expect(headerTag).toBe('<header class="pointer-events-none relative z-10">')
    expect(header).toContain('justify-end')
    expect(header).not.toContain('href="/"')
    expect(header).not.toContain('blawlor')
    expect(headerTag).not.toContain('sticky')
    expect(headerTag).not.toContain('fixed')
    expect(headerTag).not.toContain('absolute')
    expect(headerTag).not.toContain('border-b')
    expect(headerTag).not.toContain('bg-background')
  })

  it.each(['/about', '/experiments/demo-counter', '/missing', '/experiments/missing'])('retains the compact header and home link on %s', (path) => {
    const header = renderRoute(path).match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0]

    expect(header).toContain('<header class="sticky top-0 z-20 border-b border-line bg-background">')
    expect(header).toContain('justify-between')
    expect(header).toContain('href="/"')
    expect(header).toContain('blawlor<span class="text-accent">.</span>dev')
  })

  it('renders the home page with registry-driven navigation', () => {
    const html = renderRoute('/')
    const headings = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/g)
    expect(headings).toHaveLength(1)
    expect(headings?.[0]).toContain('font-hand')
    expect(headings?.[0]).toContain('text-center')
    expect(headings?.[0]).toContain('whitespace-nowrap')
    expect(headings?.[0]).toContain('blawlor<span class="text-accent">.</span>dev')
    expect(html).not.toContain('Developer portfolio &amp; playground')
    expect(html).not.toContain('Ideas into code.')
    expect(html).not.toContain('Code into something')
    expect(html).not.toContain('you can play with.')
    expect(html).not.toContain('A small corner of the internet')
    expect(html).not.toContain('A little about me')
    expect(html).toContain('<h2 id="experiments-heading"')
    expect(html).toContain('href="/experiments/demo-counter"')
    expect(html).toContain('The humble counter')
    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-label="Dark mode"')
    expect(html).toContain('aria-checked="false"')
    expect(html).toContain('>☀</span>')
    expect(html).toContain('>☾</span>')
    expect(html).not.toContain('Interactive counter')
  })

  it('renders the recruiter page with downloadable resume and contact controls', () => {
    const html = renderRoute('/about')
    expect(html).toContain('A little about me.')
    expect(html).toContain('href="/resume.pdf"')
    expect(html).toContain('download="blawlor-resume-placeholder.pdf"')
    expect(html).toContain(`mailto:${profile.email}`)
    expect(html).toContain('Copy Email')
    expect(html).toContain('aria-current="page"')
    expect(html).not.toContain('Interactive counter')
  })

  it('provides a drawing surface and accessible drawing tools only on the homepage', () => {
    const html = renderRoute('/')
    expect(html).toContain('<canvas')
    expect(html).toContain('fixed inset-0 z-0 touch-none')
    expect(html).toContain('aria-label="Drawing tools"')
    expect(html).toContain('aria-label="Pencil" aria-pressed="true"')
    expect(html).toContain('aria-label="Eraser" aria-pressed="false"')
    expect(html).toContain('aria-label="Clear drawing"')
    const cardLink = html.match(/<a\b[^>]*href="\/experiments\/demo-counter"[^>]*>/)?.[0]
    expect(cardLink).toContain('pointer-events-auto')

    for (const route of ['/about', '/experiments/demo-counter', '/missing']) {
      const innerHtml = renderRoute(route)
      expect(innerHtml).not.toContain('<canvas')
      expect(innerHtml).not.toContain('aria-label="Drawing tools"')
    }
  })

  it('resolves the experiment with a suspense fallback and engineering notes', () => {
    const html = renderRoute('/experiments/demo-counter')
    expect(html).toContain('Loading experiment')
    expect(html).toContain('How I Built This')
    expect(html).toContain('The engine is pure TypeScript')
  })

  it.each(['/missing', '/experiments/missing'])('handles unknown route %s', (path) => {
    const html = renderRoute(path)
    expect(html).toContain('404 / Not found')
    expect(html).toContain('Back to the hub')
    expect(html).toContain('Main navigation')
  })
})