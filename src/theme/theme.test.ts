import { describe, expect, it } from 'vitest'
import { parseTheme, readTheme, saveTheme, themeStorageKey } from './theme'

describe('theme preference', () => {
  it('defaults to light and accepts only valid preferences', () => {
    expect(parseTheme(null)).toBe('light')
    expect(parseTheme('system')).toBe('light')
    expect(parseTheme('dark')).toBe('dark')
    expect(parseTheme('light')).toBe('light')
  })
  it('reads and writes the namespaced preference', () => {
    const values = new Map<string, string>()
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => { values.set(key, value) },
    }
    expect(readTheme(storage)).toBe('light')
    expect(saveTheme(storage, 'light')).toBe(true)
    expect(values.get(themeStorageKey)).toBe('light')
    expect(readTheme(storage)).toBe('light')
  })
  it('handles blocked storage', () => {
    const storage = {
      getItem: (): string | null => { throw new Error('Blocked') },
      setItem: () => { throw new Error('Blocked') },
    }
    expect(readTheme(storage)).toBe('light')
    expect(saveTheme(storage, 'light')).toBe(false)
  })
})