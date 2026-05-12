import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

/**
 * Renders nested routes only when a JWT exists (after Zustand persist hydration).
 */
export function ProtectedRoute() {
  const token = useAuthStore((s) => s.token)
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
      <div className="flex min-h-[50vh] items-center justify-center font-medium text-gray-text">
        …
      </div>
    )
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
