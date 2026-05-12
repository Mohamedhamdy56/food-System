import { motion } from 'framer-motion'
import { FiLoader } from 'react-icons/fi'

export function AuthGradientButton({
  type = 'submit',
  loading,
  loadingLabel,
  children,
  disabled,
  className = '',
}) {
  const busy = Boolean(loading || disabled)
  return (
    <motion.button
      type={type}
      disabled={busy}
      className={`relative flex min-h-[56px] w-full items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FF7A00] via-[#ff8c1a] to-[#ffa033] text-base font-extrabold text-white shadow-[0_12px_40px_-8px_rgba(255,122,0,0.55)] transition-[filter] hover:brightness-[1.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF7A00]/35 disabled:opacity-60 ${className}`}
      whileHover={busy ? {} : { scale: 1.02 }}
      whileTap={busy ? {} : { scale: 0.98 }}
    >
      <span className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-40" aria-hidden />
      {loading ? (
        <span className="relative inline-flex items-center gap-3">
          <FiLoader className="size-6 animate-spin" aria-hidden />
          {loadingLabel}
        </span>
      ) : (
        <span className="relative">{children}</span>
      )}
    </motion.button>
  )
}
