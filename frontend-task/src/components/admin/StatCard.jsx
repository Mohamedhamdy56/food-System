import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'primary',
  index = 0,
}) {
  const accents = {
    primary: 'from-primary/15 to-primary/5 text-primary ring-primary/20',
    emerald: 'from-emerald-500/15 to-emerald-500/5 text-emerald-600 ring-emerald-500/20',
    sky: 'from-sky-500/15 to-sky-500/5 text-sky-600 ring-sky-500/20',
    rose: 'from-rose-500/15 to-rose-500/5 text-rose-600 ring-rose-500/20',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 28,
        delay: Math.min(index * 0.06, 0.24),
      }}
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 shadow-sm ring-1 ring-inset',
        accents[accent] || accents.primary
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{title}</p>
          <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-zinc-900">
            {value}
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm font-medium text-zinc-500">{subtitle}</p>
          ) : null}
        </div>
        {Icon ? (
          <span className="flex size-11 items-center justify-center rounded-xl bg-white/80 shadow-sm ring-1 ring-black/5">
            <Icon className="size-5" aria-hidden />
          </span>
        ) : null}
      </div>
      <motion.div
        className="pointer-events-none absolute -end-8 -top-8 size-24 rounded-full bg-white/40 blur-2xl"
        aria-hidden
        animate={{ opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
