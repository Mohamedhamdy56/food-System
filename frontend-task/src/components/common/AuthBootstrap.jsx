import { useAuthSession } from '../../hooks/useAuthSession.js'

/** Runs `/auth/me` when a JWT exists so `user` matches the backend. */
export function AuthBootstrap() {
  useAuthSession()
  return null
}
