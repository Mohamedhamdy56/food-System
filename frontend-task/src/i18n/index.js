import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ar from './locales/ar.json'

const STORAGE_KEY = 'food-order-lang'

/** Collapse regional codes (`ar-EG`, `en-US`) to supported bundles `ar` | `en`. */
export function normalizeLanguage(lng) {
  if (!lng || typeof lng !== 'string') return 'en'
  const lower = lng.toLowerCase()
  if (lower.startsWith('ar')) return 'ar'
  return 'en'
}

function applyDocumentLanguage(lng) {
  const canonical = normalizeLanguage(lng)
  const dir = canonical === 'ar' ? 'rtl' : 'ltr'
  document.documentElement.setAttribute('dir', dir)
  document.documentElement.setAttribute('lang', canonical)
}

const saved =
  typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: normalizeLanguage(saved || 'en'),
  fallbackLng: 'en',
  supportedLngs: ['en', 'ar'],
  nonExplicitSupportedLngs: true,
  load: 'languageOnly',
  interpolation: { escapeValue: false },
})

applyDocumentLanguage(i18n.language)

i18n.on('languageChanged', (lng) => {
  const canonical = normalizeLanguage(lng)
  localStorage.setItem(STORAGE_KEY, canonical)
  applyDocumentLanguage(canonical)
})

export default i18n
