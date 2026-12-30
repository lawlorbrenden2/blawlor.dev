export type Theme = 'dark' | 'light'

export const themeStorageKey = 'blawlor.theme'

export function parseTheme(value: string | null): Theme {
  return value === 'dark' ? 'dark' : 'light'
}

export function readTheme(storage: Pick<Storage, 'getItem'>): Theme {
  try {
    return parseTheme(storage.getItem(themeStorageKey))
  } catch {
    return 'light'
  }
}

export function saveTheme(storage: Pick<Storage, 'setItem'>, theme: Theme): boolean {
  try {
    storage.setItem(themeStorageKey, theme)
    return true
  } catch {
    return false
  }
}