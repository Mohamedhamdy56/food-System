import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuth } from './useAuth.js'

export function useCart(options = {}) {
  const { isAuthenticated } = useAuth()

  return useQuery({
    queryKey: queryKeys.cart.current,
    queryFn: async () => {
      const { data } = await apiClient.get('/cart')
      return data?.data ?? data
    },
    enabled: isAuthenticated,
    ...options,
  })
}
