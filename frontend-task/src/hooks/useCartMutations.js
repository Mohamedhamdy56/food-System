import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { apiClient } from '../services/api/client.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useCartStore } from '../store/cartStore.js'

function countCartItems(cart) {
  if (!cart?.items?.length) return 0
  return cart.items.reduce((n, line) => n + (line.quantity || 0), 0)
}

export function useUpdateCartItem() {
  const qc = useQueryClient()
  const { t } = useTranslation()
  const setItemCount = useCartStore((s) => s.setItemCount)

  return useMutation({
    mutationFn: async ({ productId, quantity }) => {
      const { data } = await apiClient.patch(`/cart/items/${productId}`, {
        quantity,
      })
      return data?.data ?? data
    },
    onSuccess: (cart) => {
      setItemCount(countCartItems(cart))
      qc.setQueryData(queryKeys.cart.current, cart)
    },
    onError: (err) => {
      toast.error(
        err.response?.data?.message || err.message || t('cart.updateError')
      )
    },
  })
}

export function useRemoveCartItem() {
  const qc = useQueryClient()
  const { t } = useTranslation()
  const setItemCount = useCartStore((s) => s.setItemCount)

  return useMutation({
    mutationFn: async (productId) => {
      const { data } = await apiClient.delete(`/cart/items/${productId}`)
      return data?.data ?? data
    },
    onSuccess: (cart) => {
      setItemCount(countCartItems(cart))
      qc.setQueryData(queryKeys.cart.current, cart)
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('cart.removeError')))
    },
  })
}

export function useClearCartApi() {
  const qc = useQueryClient()
  const { t } = useTranslation()
  const setItemCount = useCartStore((s) => s.setItemCount)

  return useMutation({
    mutationFn: async () => {
      const { data } = await apiClient.delete('/cart')
      return data?.data ?? data
    },
    onSuccess: (cart) => {
      setItemCount(countCartItems(cart))
      qc.setQueryData(queryKeys.cart.current, cart)
      toast.success(t('cart.cleared'))
    },
    onError: (err) => {
      toast.error(getApiErrorMessage(err, t('cart.clearError')))
    },
  })
}
