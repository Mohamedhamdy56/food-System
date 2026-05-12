import { motion } from 'framer-motion'
import { Card } from '../ui/Card.jsx'
import { cn } from '../../utils/cn.js'

export function AuthCard({ title, subtitle, children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn('w-full max-w-md', className)}
    >
      <Card hover={false} padding={false} className="overflow-hidden shadow-soft-xl">
        <div className="border-b border-black/[0.06] bg-gradient-to-br from-primary/[0.08] via-white/50 to-accent/[0.1] px-6 py-8 sm:px-8 sm:py-9">
          <h1 className="text-2xl font-extrabold tracking-tight text-secondary sm:text-[1.65rem]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 text-sm leading-relaxed text-gray-text sm:text-base">{subtitle}</p>
          ) : null}
        </div>
        <div className="bg-surface px-6 py-8 sm:px-8 sm:py-9">{children}</div>
      </Card>
    </motion.div>
  )
}
