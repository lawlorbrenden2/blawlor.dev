import { useTheme } from '../theme/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="Dark mode"
      className="relative inline-grid shrink-0 grid-cols-2 rounded-full border border-line bg-surface p-1 font-mono text-lg hover:border-accent"
      onClick={toggleTheme}
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 size-9 rounded-full bg-accent transition-transform duration-200 ease-out motion-reduce:transition-none ${theme === 'dark' ? 'translate-x-9' : 'translate-x-0'}`}
      />
      <span aria-hidden="true" className={`relative flex size-9 items-center justify-center ${theme === 'light' ? 'text-white' : 'text-muted'}`}>☀</span>
      <span aria-hidden="true" className={`relative flex size-9 items-center justify-center ${theme === 'dark' ? 'text-white' : 'text-muted'}`}>☾</span>
    </button>
  )
}