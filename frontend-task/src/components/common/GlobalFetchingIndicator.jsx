import { useIsFetching } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Slim top bar while React Query has in-flight requests (server communication).
 */
export function GlobalFetchingIndicator() {
  const n = useIsFetching({ fetchStatus: 'fetching' })
  const active = n > 0

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          role="progressbar"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-1 overflow-hidden bg-primary/15"
        >
          <motion.div
            className="h-full w-1/3 bg-gradient-to-r from-primary via-accent to-primary"
            initial={{ x: '-100%' }}
            animate={{ x: '400%' }}
            transition={{
              duration: 1.1,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
