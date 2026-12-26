export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'theme'

let mediaQueryListenerRegistered = false

const getSystemTheme = (): ResolvedTheme => {
  if (!import.meta.client) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const resolveTheme = (mode: ThemeMode): ResolvedTheme => {
  if (mode === 'system') return getSystemTheme()
  return mode
}

const applyThemeToDom = (resolved: ResolvedTheme): void => {
  if (!import.meta.client) return
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
}

export const useTheme = () => {
  const theme = useState<ThemeMode>('theme-mode', () => 'system')
  const resolvedTheme = useState<ResolvedTheme>('resolved-theme', () => 'light')

  const syncTheme = (mode: ThemeMode): void => {
    const resolved = resolveTheme(mode)
    theme.value = mode
    resolvedTheme.value = resolved
    applyThemeToDom(resolved)
  }

  const initTheme = (): void => {
    if (!import.meta.client) return

    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    const initialMode: ThemeMode =
      saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'

    syncTheme(initialMode)

    if (!mediaQueryListenerRegistered) {
      mediaQueryListenerRegistered = true
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      mediaQuery.addEventListener('change', () => {
        if (theme.value === 'system') {
          syncTheme('system')
        }
      })
    }
  }

  const setTheme = (mode: ThemeMode): void => {
    if (import.meta.client) {
      localStorage.setItem(THEME_STORAGE_KEY, mode)
    }
    syncTheme(mode)
  }

  const cycleTheme = (): void => {
    const nextOrder: Record<ThemeMode, ThemeMode> = {
      system: 'light',
      light: 'dark',
      dark: 'system',
    }
    setTheme(nextOrder[theme.value])
  }

  return {
    theme,
    resolvedTheme,
    initTheme,
    setTheme,
    cycleTheme,
  }
}
