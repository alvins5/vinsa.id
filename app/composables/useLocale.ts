export type SiteLocale = 'id' | 'en'

const LOCALE_STORAGE_KEY = 'site-locale'
const LEGACY_RESUME_LOCALE_KEY = 'resume-language'

export const useLocale = () => {
  const locale = useState<SiteLocale>('site-locale', () => 'id')

  const applyLocaleToDom = (lang: SiteLocale): void => {
    if (!import.meta.client) return
    document.documentElement.lang = lang
  }

  const initLocale = (): void => {
    if (!import.meta.client) return

    const route = useRoute()
    const queryLang = route.query.lang
    if (queryLang === 'en' || queryLang === 'id') {
      setLocale(queryLang)
      return
    }

    const saved =
      localStorage.getItem(LOCALE_STORAGE_KEY) ||
      localStorage.getItem(LEGACY_RESUME_LOCALE_KEY)
    const initial: SiteLocale = saved === 'en' || saved === 'id' ? saved : 'id'
    locale.value = initial
    applyLocaleToDom(initial)
  }

  const setLocale = (lang: SiteLocale): void => {
    locale.value = lang
    if (import.meta.client) {
      localStorage.setItem(LOCALE_STORAGE_KEY, lang)
      localStorage.setItem(LEGACY_RESUME_LOCALE_KEY, lang)
      applyLocaleToDom(lang)
    }
  }

  const toggleLocale = (): void => {
    setLocale(locale.value === 'id' ? 'en' : 'id')
  }

  return {
    locale,
    initLocale,
    setLocale,
    toggleLocale,
  }
}
