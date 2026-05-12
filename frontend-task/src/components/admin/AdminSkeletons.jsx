import { motion } from 'framer-motion'

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-2xl bg-gradient-to-br from-zinc-100 to-zinc-50 ring-1 ring-zinc-100"
          />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-2xl bg-zinc-100" />
        <div className="h-72 animate-pulse rounded-2xl bg-zinc-100" />
      </div>
      <div className="h-56 animate-pulse rounded-2xl bg-zinc-100" />
    </div>
  )
}

export function TableSkeleton({ rows = 8, cols = 5 }) {
  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      className="overflow-hidden rounded-2xl border border-zinc-100 bg-white"
    >
      <div className="divide-y divide-zinc-100">
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {Array.from({ length: cols }).map((__, c) => (
              <div
                key={c}
                className="h-4 animate-pulse rounded-md bg-zinc-100"
                style={{ animationDelay: `${(r + c) * 40}ms` }}
              />
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
