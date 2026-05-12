import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'

export function useOrderStatusMutation() {
  const { t } = useTranslation()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({ orderId, orderStatus }) => {
      const { data } = await apiClient.patch(`/orders/${orderId}/status`, {
        orderStatus,
      })
      return data?.data ?? data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'orders'] })
      qc.invalidateQueries({ queryKey: queryKeys.admin.dashboard })
      qc.invalidateQueries({ queryKey: ['orders'] })
      toast.success(t('admin.orderStatusUpdated'))
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('admin.orderStatusError')
      )
    },
  })
}
