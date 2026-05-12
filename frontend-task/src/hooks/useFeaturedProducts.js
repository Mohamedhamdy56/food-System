import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/index.js'
import { queryKeys } from '../services/queries/queryKeys.js'

/**
 * Homepage / marketing “featured” products from `GET /products/featured`.
 */
export function useFeaturedProducts(options = {}) {
  const { limit = 4, ...queryOptions } = options

  return useQuery({
    queryKey: [...queryKeys.catalog.featured, { limit }],
    queryFn: async () => {
      const { data } = await apiClient.get('/products/featured', {
        params: { limit },
      })
      return data?.data ?? data
    },
    staleTime: 2 * 60 * 1000,
    ...queryOptions,
  })
}
