import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useAdminDashboard(options = {}) {
  return useQuery({
    queryKey: queryKeys.admin.dashboard,
    queryFn: async () => {
      const { data } = await apiClient.get('/admin/dashboard')
      return data?.data ?? data
    },
    staleTime: 30 * 1000,
    ...options,
  })
}
