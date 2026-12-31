import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'

export function SiteLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main-content" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-lg bg-accent px-4 py-3 text-white focus:translate-y-0">Skip to content</a>
      <header className={isHome ? 'pointer-events-none relative z-10' : 'sticky top-0 z-20 border-b border-line bg-background'}>
        <nav aria-label="Main navigation" className={`mx-auto flex max-w-6xl items-center gap-4 px-5 py-5 sm:px-8 ${isHome ? 'justify-end' : 'justify-between'}`}>
          {!isHome && <Link to="/" className="font-mono text-sm font-medium tracking-tight sm:text-base">blawlor<span className="text-accent">.</span>dev</Link>}
          <div className="flex items-center gap-5 sm:gap-8 [&>button]:pointer-events-auto">
            <NavLink to="/about" className={({ isActive }) => `pointer-events-auto py-2 font-hand text-2xl font-semibold transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-muted'}`}>About</NavLink>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className={`mx-auto w-full max-w-6xl flex-1 px-5 pb-20 sm:px-8 ${isHome ? 'pointer-events-none pt-4 sm:pt-8' : 'pt-12 sm:pt-20'}`}>
        <Outlet />
      </main>
      <footer className={`border-t border-line${isHome ? ' pointer-events-none relative z-10' : ''}`}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-6 font-mono text-xs text-muted sm:px-8">
          <span>blawlor.dev / a work in progress</span>
          <span>Built with intention. Open to exploration.</span>
        </div>
      </footer>
    </div>
  )
}