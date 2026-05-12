import { Skeleton } from '../ui/Skeleton.jsx'

/** Lightweight fallback while lazy admin chunks load. */
export function AdminRouteFallback() {
  return (
    <div
      className="min-h-[50vh] space-y-6 p-4 sm:p-6 lg:p-8"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="space-y-3">
        <Skeleton className="h-9 w-48 max-w-full rounded-xl" />
        <Skeleton className="mx-auto h-4 w-full max-w-xl rounded-full md:mx-0" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-72 w-full rounded-2xl" />
    </div>
  )
}
