import { FiGlobe } from 'react-icons/fi'
import { useLanguage } from '../../hooks/useLanguage.js'
import { cn } from '../../utils/cn.js'

export function LanguageSwitcher({ className }) {
  const { language, setLanguage, t, dir } = useLanguage()

  return (
    <div
      dir={dir}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-2 py-1.5 shadow-soft backdrop-blur-md transition-shadow hover:shadow-soft-lg',
        className
      )}
    >
      <FiGlobe className="size-4 shrink-0 text-gray-text" aria-hidden />
      <label htmlFor="lang-switcher" className="sr-only">
        {t('language.switchLabel')}
      </label>
      <select
        id="lang-switcher"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label={t('language.switchAria')}
        className="max-w-[min(100%,11rem)] cursor-pointer bg-transparent text-sm font-semibold text-secondary outline-none"
      >
        <option value="en">{t('language.en')}</option>
        <option value="ar">{t('language.ar')}</option>
      </select>
    </div>
  )
}
