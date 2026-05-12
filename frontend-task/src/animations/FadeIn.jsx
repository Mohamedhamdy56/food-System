import { motion } from 'framer-motion'
import { EASE_OUT } from './constants.js'

const defaultTransition = {
  duration: 0.55,
  ease: EASE_OUT,
}

export function FadeIn({
  children,
  className,
  delay = 0,
  as: Component = motion.div,
  ...props
}) {
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...defaultTransition, delay }}
      {...props}
    >
      {children}
    </Component>
  )
}
