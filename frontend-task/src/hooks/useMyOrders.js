import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuth } from './useAuth.js'

export function useMyOrders(options = {}) {
  const { isAuthenticated, user } = useAuth()
  const isCustomer = user?.role === 'USER'

  return useQuery({
    queryKey: queryKeys.orders.list,
    queryFn: async () => {
      const { data } = await apiClient.get('/orders/me')
      return data?.data ?? data
    },
    enabled: Boolean(isAuthenticated && isCustomer),
    staleTime: 60 * 1000,
    ...options,
  })
}
