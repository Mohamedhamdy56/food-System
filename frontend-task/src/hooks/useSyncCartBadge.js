import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../services/api/client.js'
import { queryKeys } from '../services/queries/queryKeys.js'
import { useAuth } from './useAuth.js'
import { useCartStore } from '../store/cartStore.js'

function countCartItems(cart) {
  if (!cart?.items?.length) return 0
  return cart.items.reduce((n, line) => n + (line.quantity || 0), 0)
}

function sumGuestLines(lines) {
  if (!lines || typeof lines !== 'object') return 0
  return Object.values(lines).reduce((a, b) => a + (Number(b) || 0), 0)
}

/** Keeps navbar badge in sync with server cart when logged in; guests use persisted lines. */
export function useSyncCartBadge() {
  const { isAuthenticated } = useAuth()
  const setItemCount = useCartStore((s) => s.setItemCount)
  const guestLines = useCartStore((s) => s.guestLines)

  const { data } = useQuery({
    queryKey: queryKeys.cart.current,
    queryFn: async () => {
      const { data: body } = await apiClient.get('/cart')
      return body?.data ?? body
    },
    enabled: isAuthenticated,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      setItemCount(sumGuestLines(guestLines))
      return
    }
    setItemCount(countCartItems(data))
  }, [isAuthenticated, data, guestLines, setItemCount])
}
