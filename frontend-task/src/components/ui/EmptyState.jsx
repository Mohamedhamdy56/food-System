import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/cn.js'
import { EASE_OUT } from '../../animations/constants.js'

export function EmptyState({
  icon: Icon,
  title,
  description,
  children,
  className,
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.38, ease: EASE_OUT }}
      className={cn(
        'rounded-[var(--radius-card)] border border-black/[0.06] bg-surface px-6 py-12 text-center shadow-soft-lg sm:px-10 sm:py-14',
        className
      )}
    >
      {Icon ? (
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="size-7" aria-hidden />
        </span>
      ) : null}
      <h2 className="text-lg font-bold text-secondary sm:text-xl">{title}</h2>
      {description ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-text sm:text-base">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div> : null}
    </motion.div>
  )
}
