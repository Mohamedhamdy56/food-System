import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../../utils/formatPrice.js'

export function CartSummary({
  total,
  locale,
  itemCount,
  children,
}) {
  const { t } = useTranslation()

  return (
    <aside className="rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-lg lg:sticky lg:top-28">
      <h2 className="text-lg font-extrabold text-secondary">{t('cart.summaryTitle')}</h2>
      <p className="mt-1 text-sm text-gray-muted">
        {t('cart.summaryItems', { count: itemCount })}
      </p>

      <dl className="mt-6 space-y-3 border-t border-black/[0.06] pt-6">
        <div className="flex justify-between gap-4 text-sm font-medium text-gray-text">
          <dt>{t('cart.subtotal')}</dt>
          <dd>
            <motion.span
              key={total}
              initial={{ opacity: 0.65, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="inline-block font-bold tabular-nums text-secondary"
            >
              {formatPrice(total, locale)}
            </motion.span>
          </dd>
        </div>
      </dl>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.08 }}
        className="mt-6 border-t border-black/[0.06] pt-6"
      >
        {children}
      </motion.div>
    </aside>
  )
}
