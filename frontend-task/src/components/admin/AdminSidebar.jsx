import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiHome,
  FiPackage,
  FiShoppingBag,
  FiUsers,
  FiExternalLink,
  FiX,
} from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../hooks/useLanguage.js'
import { cn } from '../../utils/cn.js'

const navClass = ({ isActive }) =>
  cn(
    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200',
    isActive
      ? 'bg-white/10 text-white shadow-inner'
      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
  )

export function AdminSidebar({ mobileOpen, onMobileClose }) {
  const { t } = useTranslation()
  const { isRTL } = useLanguage()
  const drawerX = isRTL ? '100%' : '-100%'

  const links = [
    { to: '/admin', end: true, icon: FiHome, label: t('admin.nav.dashboard') },
    { to: '/admin/products', icon: FiPackage, label: t('admin.nav.products') },
    { to: '/admin/orders', icon: FiShoppingBag, label: t('admin.nav.orders') },
    { to: '/admin/users', icon: FiUsers, label: t('admin.nav.users') },
  ]

  const asideInner = (
    <>
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <Link
          to="/admin"
          className="text-lg font-extrabold tracking-tight text-white"
          onClick={onMobileClose}
        >
          {t('admin.brand')}
        </Link>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label={t('admin.closeMenu')}
          onClick={onMobileClose}
        >
          <FiX className="size-5" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Admin">
        {links.map(({ to, end, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={navClass}
            onClick={onMobileClose}
          >
            <Icon className="size-[18px] shrink-0 opacity-90" aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          onClick={onMobileClose}
        >
          <FiExternalLink className="size-4" aria-hidden />
          {t('admin.backToStore')}
        </Link>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 start-0 z-40 hidden w-[260px] flex-col bg-zinc-950 shadow-2xl shadow-black/40 lg:flex">
        {asideInner}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label={t('admin.closeMenu')}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: drawerX }}
              animate={{ x: 0 }}
              exit={{ x: drawerX }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
              className="fixed inset-y-0 start-0 z-50 flex w-[min(280px,85vw)] flex-col bg-zinc-950 shadow-2xl lg:hidden"
            >
              {asideInner}
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
