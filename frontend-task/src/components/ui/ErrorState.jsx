import { motion, useReducedMotion } from 'framer-motion'
import { FiRefreshCw } from 'react-icons/fi'
import { cn } from '../../utils/cn.js'
import { EASE_OUT } from '../../animations/constants.js'

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel,
  isRetrying,
  className,
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <motion.div
      role="alert"
      aria-live="assertive"
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: EASE_OUT }}
      className={cn(
        'rounded-[var(--radius-card)] border border-red-200 bg-red-50/95 px-6 py-10 text-center shadow-soft sm:px-10',
        className
      )}
    >
      {title ? (
        <h2 className="text-base font-bold text-red-900 sm:text-lg">{title}</h2>
      ) : null}
      <p className={cn('font-medium text-red-800', title ? 'mt-2' : '')}>{message}</p>
      {onRetry ? (
        <motion.button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-700 px-6 text-sm font-bold text-white shadow-soft transition-colors hover:bg-red-800 disabled:opacity-60"
          whileHover={isRetrying ? {} : { scale: 1.03 }}
          whileTap={isRetrying ? {} : { scale: 0.97 }}
        >
          <FiRefreshCw
            className={cn('size-4 shrink-0', isRetrying && 'animate-spin')}
            aria-hidden
          />
          {retryLabel}
        </motion.button>
      ) : null}
    </motion.div>
  )
}
