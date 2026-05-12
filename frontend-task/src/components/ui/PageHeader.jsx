import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/cn.js'
import { EASE_OUT } from '../../animations/constants.js'

/**
 * Standard page title region — either a centered “hero” or a row with optional actions (filters, destructive CTAs).
 */
export function PageHeader({
  title,
  subtitle,
  /** Centered catalog-style intro */
  centered = false,
  actions,
  className,
}) {
  const reduce = useReducedMotion() ?? false

  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.42, ease: EASE_OUT },
      }

  if (centered) {
    return (
      <motion.div
        {...motionProps}
        className={cn('mb-10 text-center lg:mb-12', className)}
      >
        <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-text sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </motion.div>
    )
  }

  return (
    <motion.div
      {...motionProps}
      className={cn(
        'mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className="min-w-0">
        <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 max-w-xl text-gray-text">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
      ) : null}
    </motion.div>
  )
}
