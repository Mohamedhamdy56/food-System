import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuthStore } from '../store/authStore.js'

/**
 * Validates persisted JWT against `GET /auth/me` and refreshes `user` from the server.
 * Mount once inside `QueryClientProvider` (see `AuthBootstrap`).
 */
export function useAuthSession() {
  const token = useAuthStore((s) => s.token)
  const setUser = useAuthStore((s) => s.setUser)

  const { data, isSuccess } = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      const { data: body } = await apiClient.get('/auth/me')
      const payload = body?.data ?? body
      return payload?.user ?? payload
    },
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  useEffect(() => {
    if (isSuccess && data) setUser(data)
  }, [isSuccess, data, setUser])
}
