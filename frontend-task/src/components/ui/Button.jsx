import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

const variants = {
  primary:
    'bg-primary text-white shadow-soft hover:shadow-soft-lg hover:bg-primary/95 focus-visible:ring-primary/40',
  secondary:
    'bg-secondary text-white shadow-soft hover:shadow-soft-lg hover:bg-secondary/95 focus-visible:ring-secondary/40',
  accent:
    'bg-accent text-secondary shadow-soft hover:shadow-soft-lg hover:bg-accent/95 focus-visible:ring-accent/50',
  outline:
    'border-2 border-primary bg-transparent text-primary hover:bg-primary/10 focus-visible:ring-primary/30',
  ghost:
    'bg-transparent text-primary hover:bg-primary/10 focus-visible:ring-primary/25',
}

const sizes = {
  sm: 'min-h-9 px-4 text-sm gap-1.5',
  md: 'min-h-11 px-6 text-base gap-2',
  lg: 'min-h-[52px] px-8 text-lg gap-2',
}

const base =
  'inline-flex items-center justify-center font-semibold rounded-full transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50'

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className, children, ...props },
  ref
) {
  return (
    <motion.button
      ref={ref}
      type={props.type ?? 'button'}
      className={cn(base, variants[variant], sizes[size], className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      {...props}
    >
      {children}
    </motion.button>
  )
})
