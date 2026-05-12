import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiShoppingBag } from 'react-icons/fi'
import { PageTransition } from '../animations'
import {
  AppLink,
  Container,
  EmptyState,
  PageHeader,
  PageShell,
  Skeleton,
} from '../components/ui'
import { CartItem, CartSummary } from '../components/cart'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useMenu } from '../hooks/useMenu.js'
import {
  useClearCartApi,
  useRemoveCartItem,
  useUpdateCartItem,
} from '../hooks/useCartMutations.js'
import { useCartStore } from '../store/cartStore.js'
import { mapServerCartToRows } from '../utils/cartMapping.js'
import { buildGuestCartRows } from '../utils/guestCart.js'

export function CartPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'

  const { isAuthenticated, user } = useAuth()
  const { data: cart, isLoading } = useCart()
  const { data: menu } = useMenu()

  const guestLines = useCartStore((s) => s.guestLines)
  const setGuestQty = useCartStore((s) => s.setGuestLineQuantity)
  const removeGuestLine = useCartStore((s) => s.removeGuestLine)
  const clearGuestCart = useCartStore((s) => s.clearGuestCart)

  const updateItem = useUpdateCartItem()
  const removeItem = useRemoveCartItem()
  const clearCartApi = useClearCartApi()

  const [pendingRemoveId, setPendingRemoveId] = useState(null)

  const apiRows = useMemo(() => mapServerCartToRows(cart), [cart])
  const guestRows = useMemo(
    () => buildGuestCartRows(menu, guestLines),
    [menu, guestLines]
  )

  const rows = isAuthenticated ? apiRows : guestRows

  const total = useMemo(() => {
    if (isAuthenticated) return Number(cart?.totalPrice ?? 0)
    return guestRows.reduce((s, r) => s + (Number(r.lineTotal) || 0), 0)
  }, [isAuthenticated, cart?.totalPrice, guestRows])

  const itemCount = rows.reduce((n, r) => n + (Number(r.quantity) || 0), 0)

  const isAdmin = user?.role === 'ADMIN'

  const handleRemove = async (productId) => {
    setPendingRemoveId(productId)
    try {
      if (isAuthenticated) {
        await removeItem.mutateAsync(productId)
      } else {
        removeGuestLine(productId)
      }
    } finally {
      setPendingRemoveId(null)
    }
  }

  const applyQuantity = async (productId, nextQty) => {
    const q = Math.max(1, Math.floor(Number(nextQty) || 1))
    if (isAuthenticated) {
      await updateItem.mutateAsync({ productId, quantity: q })
    } else {
      setGuestQty(productId, q)
    }
  }

  const handleIncrease = (productId) => {
    const row = rows.find((r) => r.productId === productId)
    if (!row || row.missing) return
    if (row.stock <= 0) return
    const next = Math.min(row.quantity + 1, row.stock)
    if (next === row.quantity) return
    void applyQuantity(productId, next)
  }

  const handleDecrease = (productId) => {
    const row = rows.find((r) => r.productId === productId)
    if (!row) return
    if (row.quantity <= 1) {
      void handleRemove(productId)
      return
    }
    void applyQuantity(productId, row.quantity - 1)
  }

  const handleClear = () => {
    if (isAuthenticated) clearCartApi.mutate()
    else clearGuestCart()
  }

  const pendingQtyFor = (pid) =>
    updateItem.isPending &&
    String(updateItem.variables?.productId ?? '') === String(pid)

  const pendingRemoveFor = (pid) =>
    (removeItem.isPending && removeItem.variables === pid) ||
    pendingRemoveId === pid

  const showSkeleton = isAuthenticated && isLoading

  return (
    <PageTransition transitionKey="cart">
      <PageShell>
        <Container>
          <PageHeader
            title={t('cart.title')}
            subtitle={t('cart.subtitle')}
            actions={
              rows.length > 0 ? (
                <motion.button
                  type="button"
                  onClick={handleClear}
                  disabled={isAuthenticated && clearCartApi.isPending}
                  className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-bold text-red-800 transition-colors hover:bg-red-100 disabled:opacity-50"
                >
                  {t('cart.clear')}
                </motion.button>
              ) : null
            }
          />

          {showSkeleton ? (
            <CartSkeleton />
          ) : rows.length === 0 ? (
            <EmptyState icon={FiShoppingBag} title={t('cart.empty')}>
              <AppLink to="/menu">{t('cart.browseMenu')}</AppLink>
            </EmptyState>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 xl:gap-16">
              <div className="min-w-0 rounded-[var(--radius-card)] border border-black/[0.06] bg-surface shadow-soft-lg">
                <div className="hidden border-b border-black/[0.06] px-6 py-4 md:block">
                  <div className="grid grid-cols-[minmax(0,2fr)_1fr_1fr_auto] gap-4 text-xs font-bold uppercase tracking-wider text-gray-muted">
                    <span>{t('cart.colProduct')}</span>
                    <span>{t('cart.colPrice')}</span>
                    <span>{t('cart.colQty')}</span>
                    <span className="text-end">{t('cart.colTotal')}</span>
                  </div>
                </div>

                <div className="px-4 sm:px-6">
                  <AnimatePresence initial={false} mode="popLayout">
                    {rows.map((row) => (
                      <CartItem
                        key={row.productId}
                        row={row}
                        locale={locale}
                        onDecrease={handleDecrease}
                        onIncrease={handleIncrease}
                        onRemove={handleRemove}
                        pendingQty={pendingQtyFor(row.productId)}
                        pendingRemove={pendingRemoveFor(row.productId)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <CartSummary total={total} locale={locale} itemCount={itemCount}>
                {!isAuthenticated ? (
                  <div className="space-y-4">
                    <p className="text-sm font-medium leading-relaxed text-gray-text">
                      {t('cart.loginToCheckout')}
                    </p>
                    <AppLink
                      to="/login"
                      state={{ from: { pathname: '/cart' } }}
                      variant="primary"
                      className="w-full bg-secondary hover:bg-secondary/95"
                    >
                      {t('nav.login')}
                    </AppLink>
                  </div>
                ) : isAdmin ? (
                  <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
                    {t('cart.checkoutAdminOnly')}
                  </p>
                ) : (
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <AppLink to="/checkout" className="w-full text-base font-extrabold">
                      {t('cart.proceedCheckout')}
                    </AppLink>
                  </motion.div>
                )}
              </CartSummary>
            </div>
          )}
        </Container>
      </PageShell>
    </PageTransition>
  )
}

function CartSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-4 rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="size-20 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2 pt-1">
              <Skeleton className="h-4 w-2/3 rounded-full" />
              <Skeleton className="h-3 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
      <Skeleton className="h-64 rounded-[var(--radius-card)]" />
    </div>
  )
}
