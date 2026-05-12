import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../../utils/formatPrice.js'
import { formatDateTime } from '../../utils/orderDates.js'
import { cn } from '../../utils/cn.js'

export function OrderListCard({ order, index = 0 }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'

  const id = order?._id ? String(order._id) : ''
  const shortId = id.length > 8 ? `…${id.slice(-6)}` : id
  const total = Number(order?.totalPrice) || 0
  const status = order?.orderStatus || 'PENDING'
  const created = order?.createdAt

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 28,
        delay: Math.min(index * 0.05, 0.35),
      }}
    >
      <Link
        to={`/orders/${id}`}
        className="group flex flex-col gap-4 rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-5 shadow-soft transition-all hover:border-primary/25 hover:shadow-soft-xl sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-muted">
            {t('orders.orderLabel')} #{shortId}
          </p>
          <p className="mt-1 text-sm text-gray-text">
            {created ? formatDateTime(created, locale) : '—'}
          </p>
          <span
            className={cn(
              'mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold',
              statusBadgeClass(status)
            )}
          >
            {t(`orders.status.${status}`, { defaultValue: status })}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-xl font-extrabold tabular-nums text-primary">
            {formatPrice(total, locale)}
          </p>
          <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180">
            <FiChevronRight className="size-5" aria-hidden />
          </span>
        </div>
      </Link>
    </motion.li>
  )
}

function statusBadgeClass(status) {
  switch (status) {
    case 'DELIVERED':
      return 'bg-emerald-100 text-emerald-800'
    case 'CANCELLED':
      return 'bg-red-100 text-red-800'
    case 'ON_THE_WAY':
      return 'bg-sky-100 text-sky-900'
    case 'PREPARING':
    case 'CONFIRMED':
      return 'bg-amber-100 text-amber-900'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}
