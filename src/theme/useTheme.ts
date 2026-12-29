import { useEffect, useState } from 'react'
import { parseTheme, readTheme, saveTheme, themeStorageKey } from './theme'

function initialTheme() {
  try {
    return readTheme(window.localStorage)
  } catch {
    return parseTheme(null)
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      saveTheme(window.localStorage, theme)
    } catch {
      // The toggle still works when access to storage itself is blocked.
    }
  }, [theme])

  useEffect(() => {
    function syncTheme(event: StorageEvent) {
      if (event.key === themeStorageKey || event.key === null) {
        setTheme(parseTheme(event.newValue))
      }
    }
    window.addEventListener('storage', syncTheme)
    return () => window.removeEventListener('storage', syncTheme)
  }, [])

  return { theme, toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark') }
}