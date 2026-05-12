import { cn } from '../../utils/cn.js'

/**
 * Accessible skeleton block — use inside regions with `aria-busy` / `aria-live` on parent where appropriate.
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 bg-[length:180%_100%]',
        className
      )}
      aria-hidden
      {...props}
    />
  )
}

export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={cn('space-y-2', className)} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-3.5 rounded-full', i === 0 ? 'w-4/5' : i === lines - 1 ? 'w-3/5' : 'w-full')}
        />
      ))}
    </div>
  )
}

export function SkeletonCard({ className }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[var(--radius-card)] border border-black/[0.06] bg-surface shadow-soft',
        className
      )}
      aria-hidden
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none rounded-t-[var(--radius-card)]" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-2/3 rounded-full" />
        <Skeleton className="h-3 w-full rounded-full" />
      </div>
    </div>
  )
}
