import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile'
import App from './App'

function renderRoute(path: string) {
  return renderToString(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

describe('hub routes', () => {
  it('renders the home page with registry-driven navigation', () => {
    const html = renderRoute('/')
    expect(html).toContain('Ideas into code.')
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