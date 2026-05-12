import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiChevronDown,
  FiLogOut,
  FiLayout,
  FiShoppingBag,
  FiPackage,
  FiShield,
} from 'react-icons/fi'
import { useClickOutside } from '../../hooks/useClickOutside.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useLanguage } from '../../hooks/useLanguage.js'
import { cn } from '../../utils/cn.js'

export function UserMenu() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useClickOutside(ref, () => setOpen(false), open)

  const initial = user?.name?.[0] || user?.email?.[0] || '?'

  const isCustomer = user?.role === 'USER'
  const isAdmin = user?.role === 'ADMIN'

  const items = [
    ...(isAdmin
      ? [{ to: '/admin', icon: FiShield, label: t('nav.admin') }]
      : []),
    { to: '/dashboard', icon: FiLayout, label: t('nav.dashboard') },
    ...(isCustomer
      ? [{ to: '/orders', icon: FiPackage, label: t('nav.orders') }]
      : []),
    { to: '/cart', icon: FiShoppingBag, label: t('nav.cart') },
  ]

  return (
    <div className="relative" ref={ref}>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex items-center gap-2 rounded-full border border-white/60 bg-white/80 py-1.5 ps-3 pe-2 text-sm font-semibold text-secondary shadow-soft',
          'transition-[box-shadow,transform] duration-200 hover:shadow-soft-lg hover:bg-white'
        )}
        whileTap={{ scale: 0.98 }}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
          {initial.toUpperCase()}
        </span>
        <span className="hidden max-w-[120px] truncate sm:inline">
          {user?.name || user?.email || 'Account'}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FiChevronDown className="size-4 text-gray-text" aria-hidden />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="absolute end-0 top-[calc(100%+10px)] z-50 min-w-[220px] overflow-hidden rounded-2xl border border-white/60 bg-white/95 py-2 shadow-soft-xl backdrop-blur-xl"
          >
            <p className="border-b border-black/[0.06] px-4 py-3 text-xs text-gray-muted">
              {user?.email}
            </p>
            {items.map(({ to, icon: Icon, label }) => (
              <Link
                key={label}
                to={to}
                role="menuitem"
                className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-secondary transition-colors hover:bg-primary/10"
                onClick={() => setOpen(false)}
              >
                <Icon className="size-4 shrink-0 text-primary" aria-hidden />
                {label}
              </Link>
            ))}
            <button
              type="button"
              role="menuitem"
              className="flex w-full items-center gap-3 border-t border-black/[0.06] px-4 py-2.5 text-start text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
              onClick={() => {
                setOpen(false)
                logout()
              }}
            >
              <FiLogOut className="size-4 shrink-0" aria-hidden />
              {t('nav.logout')}
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
