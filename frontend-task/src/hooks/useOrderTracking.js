import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuth } from './useAuth.js'

export function useOrderTracking(orderId, options = {}) {
  const { isAuthenticated, user } = useAuth()
  const id = orderId ? String(orderId) : ''
  const isCustomer = user?.role === 'USER'

  return useQuery({
    queryKey: queryKeys.orders.tracking(id),
    queryFn: async () => {
      const { data } = await apiClient.get(`/orders/${id}/tracking`)
      return data?.data ?? data
    },
    enabled: Boolean(id && isAuthenticated && isCustomer),
    ...options,
  })
}
