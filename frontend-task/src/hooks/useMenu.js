import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/index.js'
import { queryKeys } from '../services/queries/queryKeys.js'

/**
 * Example catalog hook — maps backend `{ success, data }` envelope.
 * Disable until API is reachable if needed: `enabled: false`.
 */
export function useMenu(options = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.menu,
    queryFn: async () => {
      const { data } = await apiClient.get('/menu')
      return data?.data ?? data
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}
