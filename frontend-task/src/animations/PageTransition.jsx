import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT } from './constants.js'

export function PageTransition({ children, transitionKey = 'page' }) {
  const reduceMotion = useReducedMotion()
  const reduce = reduceMotion ?? false

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={transitionKey}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -6 }}
        transition={{
          duration: reduce ? 0 : 0.38,
          ease: EASE_OUT,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
