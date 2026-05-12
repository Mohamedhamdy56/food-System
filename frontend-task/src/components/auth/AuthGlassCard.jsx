import { motion } from 'framer-motion'
import { EASE_OUT } from '../../animations/constants.js'

/** Glassmorphism card wrapper with entrance + hover glow (auth flows). */
export function AuthGlassCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.05 }}
      className="mx-auto w-full max-w-md"
    >
      <motion.div
        initial={{ boxShadow: '0 24px 80px -12px rgba(31,41,55,0.18)' }}
        whileHover={{
          y: -3,
          boxShadow:
            '0 28px 90px -12px rgba(255,122,0,0.18), 0 24px 80px -12px rgba(31,41,55,0.2)',
          transition: { type: 'spring', stiffness: 380, damping: 28 },
        }}
        className="rounded-[24px] border border-white/70 bg-white/75 p-8 backdrop-blur-2xl sm:p-10"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
