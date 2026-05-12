import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

const base =
  'rounded-[var(--radius-card)] bg-surface text-gray-dark shadow-soft border border-black/[0.04] transition-shadow duration-300'

export function Card({
  children,
  className,
  padding = true,
  hover = true,
  ...props
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <motion.article
      className={cn(
        base,
        padding && 'p-5 sm:p-6',
        hover && 'hover:shadow-soft-lg',
        className
      )}
      whileHover={
        hover && !reduce ? { y: -4, scale: 1.008 } : undefined
      }
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      {...props}
    >
      {children}
    </motion.article>
  )
}

Card.Header = function CardHeader({ children, className }) {
  return <div className={cn('mb-4', className)}>{children}</div>
}

Card.Title = function CardTitle({ children, className }) {
  return (
    <h3
      className={cn(
        'font-bold text-lg sm:text-xl tracking-tight text-secondary',
        className
      )}
    >
      {children}
    </h3>
  )
}

Card.Body = function CardBody({ children, className }) {
  return (
    <div
      className={cn('text-gray-text text-sm sm:text-base leading-relaxed', className)}
    >
      {children}
    </div>
  )
}
