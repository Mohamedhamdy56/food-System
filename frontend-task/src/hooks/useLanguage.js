import { useTranslation } from 'react-i18next'
import { normalizeLanguage } from '../i18n/index.js'

export function useLanguage() {
  const { i18n, t } = useTranslation()

  const language = normalizeLanguage(i18n.language)
  const isRTL = language === 'ar'
  const dir = isRTL ? 'rtl' : 'ltr'

  const setLanguage = (lng) => {
    void i18n.changeLanguage(normalizeLanguage(lng))
  }

  const toggleLanguage = () => {
    void i18n.changeLanguage(language === 'ar' ? 'en' : 'ar')
  }

  return { t, language, isRTL, dir, setLanguage, toggleLanguage, i18n }
}
