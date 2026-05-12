import { cn } from '../../utils/cn.js'

const variants = {
  default: 'border border-black/[0.06] bg-surface shadow-soft-lg',
  muted: 'border border-black/[0.06] bg-white/90 shadow-soft backdrop-blur-sm',
  warning: 'border border-amber-200 bg-amber-50/95 shadow-soft-lg',
  danger: 'border border-red-200 bg-red-50/95 shadow-soft',
}

/**
 * Generic elevated panel — cards, notices, inset sections.
 */
export function Surface({
  variant = 'default',
  padding = true,
  children,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)]',
        variants[variant],
        padding && 'p-6 sm:p-8',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
