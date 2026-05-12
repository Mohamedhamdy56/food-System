import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

const variants = {
  primary:
    'inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-8 font-bold text-white shadow-soft-lg transition-[box-shadow,transform] duration-200 hover:bg-primary/95 hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2',
  outline:
    'inline-flex min-h-11 items-center justify-center rounded-full border-2 border-primary bg-transparent px-6 font-bold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2',
  muted:
    'inline-flex items-center justify-center font-bold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 rounded-sm',
}

/**
 * Opinionated navigation links for CTAs — keeps hover/focus rings consistent app-wide.
 */
export function AppLink({
  to,
  variant = 'primary',
  className,
  children,
  ...props
}) {
  return (
    <Link to={to} className={cn(variants[variant], className)} {...props}>
      {children}
    </Link>
  )
}
