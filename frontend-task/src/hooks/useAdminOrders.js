import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useAdminOrders(filters, options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.orders(filters),
    queryFn: async () => {
      const { data } = await apiClient.get('/admin/orders', { params: filters })
      return {
        items: data?.data ?? [],
        pagination: data?.pagination ?? {
          page: 1,
          limit: 20,
          total: 0,
          pages: 0,
        },
      }
    },
    placeholderData: (prev) => prev,
    ...options,
  })
}
