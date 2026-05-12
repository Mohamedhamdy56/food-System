import { useAuthStore } from '../store/authStore'

/** Subscribe to auth slice; `logout` / `setAuth` stable from store. */
export function useAuth() {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const setAuth = useAuthStore((s) => s.setAuth)
  const setUser = useAuthStore((s) => s.setUser)
  const logout = useAuthStore((s) => s.logout)

  return {
    token,
    user,
    isAuthenticated: Boolean(token),
    setAuth,
    setUser,
    logout,
  }
}
