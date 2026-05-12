import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { PageTransition } from '../animations'
import { Container } from '../components/ui'
import { OrderTimeline } from '../components/orders/OrderTimeline.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useOrderDetail } from '../hooks/useOrderDetail.js'
import { useOrderTracking } from '../hooks/useOrderTracking.js'
import { formatPrice } from '../utils/formatPrice.js'
import { formatDateTime } from '../utils/orderDates.js'
import { getApiErrorMessage } from '../utils/apiError.js'

export function OrderDetailPage() {
  const { orderId } = useParams()
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const { user } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const {
    data: detail,
    isLoading: loadingDetail,
    isError: errDetail,
    error: errorDetail,
  } = useOrderDetail(orderId)

  const { data: tracking, isLoading: loadingTrack } = useOrderTracking(orderId)

  const loading = loadingDetail || (!isAdmin && loadingTrack)

  const timeline =
    tracking?.timeline ??
    (Array.isArray(detail?.statusHistory) ? detail.statusHistory : [])

  const orderStatus =
    tracking?.orderStatus ?? detail?.orderStatus ?? 'PENDING'

  const items = detail?.items ?? []

  if (isAdmin) {
    return (
      <PageTransition transitionKey="order-admin">
        <Container className="py-16 text-center">
          <p className="font-semibold text-secondary">{t('orders.adminOnly')}</p>
          <Link to="/orders" className="mt-4 inline-block font-bold text-primary hover:underline">
            {t('orders.backToList')}
          </Link>
        </Container>
      </PageTransition>
    )
  }

  return (
    <PageTransition transitionKey={`order-${orderId}`}>
      <div className="pb-24 pt-8 sm:pb-28 sm:pt-10">
        <Container>
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-primary"
            >
              <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
              {t('orders.backToList')}
            </Link>
          </motion.div>

          {loading ? (
            <div className="h-96 animate-pulse rounded-[var(--radius-card)] bg-gray-100" />
          ) : errDetail ? (
            <p className="rounded-xl bg-red-50 p-6 text-center font-semibold text-red-800">
              {getApiErrorMessage(errorDetail, t('orders.detailError'))}
            </p>
          ) : detail ? (
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-lg sm:p-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-muted">
                        {t('orders.orderLabel')}
                      </p>
                      <p className="mt-1 font-mono text-sm text-secondary">
                        {String(detail._id)}
                      </p>
                      <p className="mt-3 text-sm text-gray-text">
                        {t('orders.placedAt')}{' '}
                        {detail.createdAt
                          ? formatDateTime(detail.createdAt, locale)
                          : '—'}
                      </p>
                    </div>
                    <motion.p
                      key={detail.totalPrice}
                      initial={{ scale: 0.96, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-2xl font-extrabold tabular-nums text-primary"
                    >
                      {formatPrice(Number(detail.totalPrice) || 0, locale)}
                    </motion.p>
                  </div>

                  <div className="mt-8 grid gap-6 border-t border-black/[0.06] pt-8 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-muted">
                        {t('orders.address')}
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-secondary">
                        {detail.address}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-muted">
                        {t('orders.payment')}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-secondary">
                        {detail.paymentMethod === 'ONLINE'
                          ? t('cart.payOnline')
                          : t('cart.payCod')}
                      </p>
                      <p className="mt-1 text-xs text-gray-muted">
                        {t('orders.paymentStatus')}: {detail.paymentStatus}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 }}
                  className="rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-lg sm:p-8"
                >
                  <h2 className="mb-6 text-lg font-extrabold text-secondary">
                    {t('orders.itemsHeading')}
                  </h2>
                  <ul className="divide-y divide-black/[0.06]">
                    {items.map((line, idx) => {
                      const p = line.product
                      const prod = typeof p === 'object' && p ? p : null
                      const name = prod?.name ?? t('orders.unknownItem')
                      const ar = prod?.arabicName ?? ''
                      const qty = line.quantity
                      const unit = Number(line.unitPrice) || 0
                      const lineTotal = qty * unit
                      return (
                        <motion.li
                          key={`${line.product}-${idx}`}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * idx }}
                          className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0"
                        >
                          <div>
                            <p className="font-bold text-secondary">{name}</p>
                            {ar ? (
                              <p className="text-sm text-gray-muted" dir="rtl">
                                {ar}
                              </p>
                            ) : null}
                            <p className="mt-1 text-xs text-gray-muted">
                              {formatPrice(unit, locale)} × {qty}
                            </p>
                          </div>
                          <p className="font-bold tabular-nums text-secondary">
                            {formatPrice(lineTotal, locale)}
                          </p>
                        </motion.li>
                      )
                    })}
                  </ul>
                </motion.div>

                <OrderTimeline orderStatus={orderStatus} timeline={timeline} />
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[var(--radius-card)] border border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 p-6 shadow-soft-lg"
                >
                  <p className="text-sm font-bold uppercase tracking-wider text-primary">
                    {t('orders.statusTitle')}
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-secondary">
                    {t(`orders.status.${orderStatus}`, {
                      defaultValue: orderStatus,
                    })}
                  </p>
                  <p className="mt-4 text-sm text-gray-text">{t('orders.statusHint')}</p>
                </motion.div>
              </aside>
            </div>
          ) : null}
        </Container>
      </div>
    </PageTransition>
  )
}
