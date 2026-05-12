import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { apiClient } from '../services/api/client.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuth } from './useAuth.js'
import { useCartStore } from '../store/cartStore.js'

function countCartItems(cart) {
  if (!cart?.items?.length) return 0
  return cart.items.reduce((n, line) => n + (line.quantity || 0), 0)
}

export function useAddToCart() {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { isAuthenticated } = useAuth()
  const addGuestLine = useCartStore((s) => s.addGuestLine)
  const setItemCount = useCartStore((s) => s.setItemCount)

  return useMutation({
    mutationFn: async ({ productId, quantity = 1 }) => {
      if (!isAuthenticated) {
        addGuestLine(productId, quantity)
        return { mode: 'guest' }
      }
      const { data } = await apiClient.post('/cart/items', {
        productId,
        quantity,
      })
      const cart = data?.data ?? data
      return { mode: 'api', cart }
    },
    onSuccess: (result) => {
      if (result?.mode === 'api' && result.cart) {
        setItemCount(countCartItems(result.cart))
        queryClient.setQueryData(queryKeys.cart.current, result.cart)
      }
      toast.success(t('menu.addedToCart'))
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('menu.addToCartError')))
    },
  })
}
