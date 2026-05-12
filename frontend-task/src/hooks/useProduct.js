import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useProduct(productId, options = {}) {
  const id = productId ? String(productId) : ''

  return useQuery({
    queryKey: queryKeys.catalog.product(id),
    queryFn: async () => {
      const { data } = await apiClient.get(`/products/${id}`)
      return data?.data ?? data
    },
    enabled: Boolean(id),
    staleTime: 2 * 60 * 1000,
    ...options,
  })
}
