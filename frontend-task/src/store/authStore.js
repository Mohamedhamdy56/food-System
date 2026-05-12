import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PASSWORD_RESET_TOKEN_KEY } from '../constants/storageKeys.js'
import { queryClient } from '../services/queryClient.js'

/**
 * Auth state — JWT (`token`) persisted; `user` hydrated from login and `/auth/me`.
 * Logout clears React Query cache so no stale protected data remains.
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,

      setAuth: (token, user = null) => set({ token, user }),

      setUser: (user) => set({ user }),

      logout: () => {
        try {
          sessionStorage.removeItem(PASSWORD_RESET_TOKEN_KEY)
        } catch {
          /* ignore */
        }
        queryClient.clear()
        set({ token: null, user: null })
      },

      /** True when a Bearer token exists (cookie-only sessions still work via API). */
      isAuthenticated: () => Boolean(get().token),
    }),
    {
      name: 'food-order-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
)
