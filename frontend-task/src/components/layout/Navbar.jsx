import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { UserMenu } from './UserMenu.jsx'
import { useUiStore } from '../../store/uiStore.js'
import { useLanguage } from '../../hooks/useLanguage.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useSyncCartBadge } from '../../hooks/useSyncCartBadge.js'
import { useCartStore } from '../../store/cartStore.js'
import { cn } from '../../utils/cn.js'

const navLinkClass = ({ isActive }) =>
  cn(
    'relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200',
    isActive
      ? 'bg-primary text-white shadow-soft'
      : 'text-secondary hover:bg-white/80 hover:shadow-soft'
  )

function DesktopNav() {
  const { t } = useLanguage()

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label={t('nav.ariaMain')}>
      <NavLink to="/" end className={navLinkClass}>
        {t('nav.home')}
      </NavLink>
      <NavLink to="/menu" className={navLinkClass}>
        {t('nav.menu')}
      </NavLink>
    </nav>
  )
}

function CartIconLink({ className, onClick }) {
  const count = useCartStore((s) => s.itemCount)
  const { t } = useLanguage()

  return (
    <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
      <Link
        to="/cart"
        onClick={onClick}
        className={cn(
          'relative flex size-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-secondary shadow-soft transition-shadow duration-200 hover:bg-white hover:shadow-soft-lg',
          className
        )}
        aria-label={t('nav.cart')}
      >
        <FiShoppingBag className="size-[22px]" aria-hidden />
        <AnimatePresence mode="wait">
          {count > 0 ? (
            <motion.span
              key={count}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -end-0.5 -top-0.5 flex min-h-[20px] min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold leading-none text-white shadow-soft"
            >
              {count > 99 ? '99+' : count}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </Link>
    </motion.div>
  )
}

export function Navbar() {
  useSyncCartBadge()

  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen)
  const setMobileNavOpen = useUiStore((s) => s.setMobileNavOpen)
  const { t } = useLanguage()
  const { isAuthenticated } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/65 shadow-soft backdrop-blur-2xl supports-[backdrop-filter]:bg-white/55">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-secondary transition-colors hover:text-primary sm:text-xl"
        >
          <span className="rounded-xl bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-105">
            {t('app.name')}
          </span>
        </Link>

        <DesktopNav />

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <CartIconLink onClick={() => setMobileNavOpen(false)} />

          {isAuthenticated ? (
            <div className="hidden md:block">
              <UserMenu />
            </div>
          ) : (
            <motion.div
              className="hidden md:block"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                to="/login"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white shadow-soft-lg transition-shadow duration-200 hover:bg-primary/95 hover:shadow-soft-xl"
              >
                {t('nav.login')}
              </Link>
            </motion.div>
          )}

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-white/60 bg-white/70 text-secondary shadow-soft transition-all hover:bg-white hover:shadow-soft-lg lg:hidden"
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            {mobileNavOpen ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileNavOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/40 bg-white/50 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <NavLink
                to="/"
                end
                className={navLinkClass}
                onClick={() => setMobileNavOpen(false)}
              >
                {t('nav.home')}
              </NavLink>
              <NavLink
                to="/menu"
                className={navLinkClass}
                onClick={() => setMobileNavOpen(false)}
              >
                {t('nav.menu')}
              </NavLink>
              <div className="pt-2 sm:hidden">
                <LanguageSwitcher className="w-full justify-between" />
              </div>
              {isAuthenticated ? (
                <div className="flex flex-col gap-3 border-t border-black/[0.06] pt-4">
                  <UserMenu />
                </div>
              ) : (
                <Link
                  to="/login"
                  className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-primary text-center text-sm font-bold text-white shadow-soft-lg"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {t('nav.login')}
                </Link>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
