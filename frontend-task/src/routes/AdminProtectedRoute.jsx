import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

/** Admin-only area — `/admin/*`. Redirects non-admins to home. */
export function AdminProtectedRoute() {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const location = useLocation()
  const [hydrated, setHydrated] = useState(
    () => useAuthStore.persist?.hasHydrated?.() ?? false
  )

  useEffect(() => {
    const finish = () => setHydrated(true)
    if (useAuthStore.persist?.hasHydrated?.()) finish()
    const unsub = useAuthStore.persist?.onFinishHydration?.(finish)
    return unsub
  }, [])

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-zinc-50 font-medium text-zinc-500">
        …
      </div>
    )
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (user?.role !== 'ADMIN') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
