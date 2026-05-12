import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { apiClient } from '../services/api/client.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useCartStore } from '../store/cartStore.js'

export function useCheckout() {
  const { t } = useTranslation()
  const qc = useQueryClient()
  const setItemCount = useCartStore((s) => s.setItemCount)

  return useMutation({
    mutationFn: async ({ address, paymentMethod, mockPaymentSuccess }) => {
      const { data } = await apiClient.post('/orders/checkout', {
        address,
        paymentMethod,
        ...(mockPaymentSuccess !== undefined ? { mockPaymentSuccess } : {}),
      })
      return data?.data ?? data
    },
    onSuccess: () => {
      setItemCount(0)
      qc.setQueryData(queryKeys.cart.current, {
        items: [],
        totalPrice: 0,
      })
      qc.invalidateQueries({ queryKey: queryKeys.cart.current })
      qc.invalidateQueries({ queryKey: queryKeys.orders.list })
      toast.success(t('cart.checkoutSuccess'))
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('cart.checkoutError')))
    },
  })
}
