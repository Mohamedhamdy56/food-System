import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiCoffee, FiShoppingBag, FiZap } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { EASE_OUT } from '../../animations/constants.js'

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80'

/**
 * Premium split auth layout: animated blobs, hero column, mobile strip, form column.
 */
export function AuthSplitShell({
  badge,
  headline,
  sub,
  chip1,
  chip2,
  imageSrc = DEFAULT_IMAGE,
  mobileImageSrc,
  badgeIcon: BadgeIcon = FiZap,
  children,
}) {
  const { t } = useTranslation()
  const mobileSrc = mobileImageSrc ?? imageSrc
  const showChips = Boolean(chip1 && chip2)

  return (
    <div className="relative flex min-h-dvh flex-col bg-[#FFF7ED]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute -start-24 top-20 size-[420px] rounded-full bg-[#FF7A00]/25 blur-[100px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -end-16 bottom-32 size-[380px] rounded-full bg-[#FFC107]/35 blur-[90px]"
          animate={{ scale: [1.05, 1, 1.05], opacity: [0.25, 0.42, 0.25] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute start-1/3 top-1/2 size-[280px] rounded-full bg-orange-300/20 blur-[80px]"
          animate={{ y: [0, -24, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <header className="relative z-30 flex items-center justify-between px-4 py-4 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-bold text-[#1F2937] shadow-soft backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40"
        >
          <FiArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {t('nav.home')}
        </Link>
        <LanguageSwitcher />
      </header>

      <div className="relative z-10 flex flex-1 flex-col lg:min-h-0 lg:flex-row">
        <aside className="relative order-2 hidden flex-1 flex-col justify-center px-10 pb-16 pt-4 lg:order-1 lg:flex lg:max-w-[52%] lg:px-14 lg:pb-24 xl:px-20">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="relative mx-auto max-w-xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.45, ease: EASE_OUT }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF7A00] shadow-sm backdrop-blur-md"
            >
              <BadgeIcon className="size-3.5" aria-hidden />
              {badge}
            </motion.span>

            <h1 className="font-[family-name:var(--font-sans)] text-4xl font-extrabold leading-[1.1] tracking-tight text-[#1F2937] sm:text-5xl xl:text-[3.25rem]">
              {headline}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600 sm:text-xl">{sub}</p>

            <div className="relative mt-12 overflow-hidden rounded-[28px] ring-1 ring-black/[0.06] shadow-soft-xl">
              <img
                src={imageSrc}
                alt=""
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#FF7A00]/25 via-transparent to-[#FFC107]/20" />
            </div>

            {showChips ? (
              <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold text-[#1F2937]/70">
                <span className="inline-flex items-center gap-2 rounded-2xl bg-white/60 px-4 py-2 shadow-sm backdrop-blur-sm">
                  <FiCoffee className="size-5 text-[#FF7A00]" aria-hidden />
                  {chip1}
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-white/60 px-4 py-2 shadow-sm backdrop-blur-sm">
                  <FiShoppingBag className="size-5 text-[#FFC107]" aria-hidden />
                  {chip2}
                </span>
              </div>
            ) : null}
          </motion.div>
        </aside>

        <section className="relative order-2 px-6 pb-8 lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="overflow-hidden rounded-[24px] ring-1 ring-black/[0.06] shadow-soft-xl"
          >
            <img
              src={mobileSrc}
              alt=""
              className="aspect-[16/9] w-full object-cover"
              loading="lazy"
            />
            <div className="border-t border-black/[0.06] bg-gradient-to-br from-white/90 to-[#FFF7ED] px-5 py-5 backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF7A00]">{badge}</p>
              <p className="mt-2 text-xl font-extrabold leading-tight text-[#1F2937]">{headline}</p>
            </div>
          </motion.div>
        </section>

        <main className="relative order-1 flex flex-1 flex-col justify-center px-4 pb-16 pt-2 sm:px-8 lg:order-2 lg:max-w-[48%] lg:px-12 lg:pb-24 xl:px-16">
          {children}
        </main>
      </div>
    </div>
  )
}
