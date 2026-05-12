import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function sumGuestLines(lines) {
  return Object.values(lines).reduce((a, b) => a + (Number(b) || 0), 0)
}

/**
 * Guest cart: `guestLines` maps productId → quantity (persisted).
 * Logged-in cart state comes from React Query (`queryKeys.cart.current`, `useCart`, `useCartMutations`).
 * `itemCount`: badge — guests use sum(guestLines); authenticated users use server counts from sync/mutations.
 */
export const useCartStore = create(
  persist(
    (set, get) => ({
      itemCount: 0,
      guestLines: {},

      setItemCount: (n) => set({ itemCount: Math.max(0, Number(n) || 0) }),

      addGuestLine: (productId, qty = 1) => {
        const id = String(productId)
        const q = Math.max(1, Number(qty) || 1)
        const lines = { ...get().guestLines }
        lines[id] = (lines[id] || 0) + q
        set({ guestLines: lines, itemCount: sumGuestLines(lines) })
      },

      setGuestLineQuantity: (productId, qty) => {
        const id = String(productId)
        const lines = { ...get().guestLines }
        const q = Math.floor(Number(qty) || 0)
        if (q <= 0) delete lines[id]
        else lines[id] = q
        set({ guestLines: lines, itemCount: sumGuestLines(lines) })
      },

      removeGuestLine: (productId) => {
        const id = String(productId)
        const lines = { ...get().guestLines }
        delete lines[id]
        set({ guestLines: lines, itemCount: sumGuestLines(lines) })
      },

      clearGuestCart: () => set({ guestLines: {}, itemCount: 0 }),

      /** @deprecated Only used where product id is unknown — prefer addGuestLine */
      addItems: (qty = 1) =>
        set({ itemCount: get().itemCount + Math.max(1, qty) }),

      clear: () => set({ itemCount: 0, guestLines: {} }),
    }),
    {
      name: 'food-order-cart',
      partialize: (state) => ({ guestLines: state.guestLines }),
      onRehydrateStorage: () => (state) => {
        if (state?.guestLines && typeof state.guestLines === 'object') {
          state.itemCount = sumGuestLines(state.guestLines)
        }
      },
    }
  )
)
