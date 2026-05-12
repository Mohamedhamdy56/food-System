import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { ORDER_PIPELINE } from '../../constants/orderPipeline.js'
import { formatDateTime, pickTimelineDate } from '../../utils/orderDates.js'
import { cn } from '../../utils/cn.js'

export function OrderTimeline({ orderStatus, timeline = [] }) {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'

  const cancelled = orderStatus === 'CANCELLED'
  const activeIdx = cancelled ? -1 : ORDER_PIPELINE.indexOf(orderStatus)
  const safeIdx = activeIdx >= 0 ? activeIdx : 0

  return (
    <div className="rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-lg sm:p-8">
      <h3 className="mb-8 text-lg font-extrabold text-secondary">
        {t('orders.trackingTitle')}
      </h3>

      {cancelled ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-800"
        >
          {t('orders.cancelledBanner')}
        </motion.div>
      ) : null}

      <ol className="relative space-y-0">
        {ORDER_PIPELINE.map((statusKey, index) => {
          const at = pickTimelineDate(timeline, statusKey)
          const done = !cancelled && safeIdx > index
          const current = !cancelled && orderStatus === statusKey
          const upcoming = !cancelled && safeIdx < index

          const segmentFill = cancelled
            ? 0.08
            : safeIdx >= index + 1
              ? 1
              : safeIdx === index
                ? 0.5
                : 0

          return (
            <li key={statusKey} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 26,
                    delay: Math.min(index * 0.06, 0.36),
                  }}
                  className={cn(
                    'relative z-[2] flex size-12 items-center justify-center rounded-full border-2 text-sm font-extrabold shadow-soft transition-colors',
                    done &&
                      'border-primary bg-primary text-white',
                    current &&
                      !done &&
                      'border-primary bg-white text-primary shadow-soft-lg ring-4 ring-primary/30',
                    upcoming && 'border-gray-200 bg-white text-gray-muted',
                    cancelled && 'border-gray-200 bg-gray-100 text-gray-400'
                  )}
                >
                  {done ? (
                    <FiCheck className="size-6" strokeWidth={2.5} aria-hidden />
                  ) : (
                    <span aria-hidden>{index + 1}</span>
                  )}
                  {current ? (
                    <motion.span
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-primary"
                      animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.85, 0.5] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  ) : null}
                </motion.div>

                {index < ORDER_PIPELINE.length - 1 ? (
                  <div className="relative flex min-h-[44px] w-0.5 flex-1 justify-center bg-gray-200/90">
                    <motion.div
                      className="absolute bottom-0 start-0 top-0 w-full origin-top rounded-full bg-gradient-to-b from-primary to-primary/85"
                      initial={false}
                      animate={{
                        scaleY: cancelled ? 0.08 : segmentFill,
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'top' }}
                    />
                  </div>
                ) : null}
              </div>

              <div className={cn('pb-10 pt-1', index === ORDER_PIPELINE.length - 1 && 'pb-0')}>
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    'text-base font-bold',
                    current ? 'text-primary' : 'text-secondary',
                    upcoming && 'text-gray-muted',
                    cancelled && 'text-gray-400'
                  )}
                >
                  {t(`orders.status.${statusKey}`)}
                </motion.p>
                {at ? (
                  <p className="mt-1 text-xs font-medium text-gray-muted sm:text-sm">
                    {formatDateTime(at, locale)}
                  </p>
                ) : current ? (
                  <p className="mt-1 text-xs font-semibold text-primary/90">
                    {t('orders.inProgress')}
                  </p>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
