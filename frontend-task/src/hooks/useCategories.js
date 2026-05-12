import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useCategories(options = {}) {
  return useQuery({
    queryKey: queryKeys.catalog.categories,
    queryFn: async () => {
      const { data } = await apiClient.get('/categories')
      return data?.data ?? data
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  })
}
