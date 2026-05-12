import { useTranslation } from 'react-i18next'

/** Keyboard-only skip link — jumps to `#main-content`. */
export function SkipLink() {
  const { t } = useTranslation()

  return (
    <a
      href="#main-content"
      className={[
        'fixed start-4 top-4 z-[300] -translate-y-[140%] rounded-full bg-primary px-4 py-2.5',
        'text-sm font-bold text-white shadow-soft-xl outline-none transition-transform',
        'focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary',
      ].join(' ')}
    >
      {t('ui.skipToContent')}
    </a>
  )
}
