import { FiPackage } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { PageTransition } from '../animations'
import {
  AppLink,
  Container,
  EmptyState,
  ErrorState,
  PageHeader,
  PageShell,
  Skeleton,
  Surface,
} from '../components/ui'
import { getApiErrorMessage } from '../utils/apiError.js'
import { OrderListCard } from '../components/orders/OrderListCard.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useMyOrders } from '../hooks/useMyOrders.js'

export function OrdersPage() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const { data, isLoading, isError, error, refetch, isFetching } = useMyOrders()

  const orders = Array.isArray(data) ? data : []

  if (isAdmin) {
    return (
      <PageTransition transitionKey="orders-admin">
        <PageShell variant="tallTop">
          <Container className="max-w-lg text-center">
            <Surface variant="warning">
              <p className="font-semibold text-amber-950">{t('orders.adminOnly')}</p>
              <AppLink to="/dashboard" variant="muted" className="mt-6 inline-flex">
                {t('nav.dashboard')}
              </AppLink>
            </Surface>
          </Container>
        </PageShell>
      </PageTransition>
    )
  }

  return (
    <PageTransition transitionKey="orders">
      <PageShell>
        <Container>
          <PageHeader title={t('orders.title')} subtitle={t('orders.subtitle')} />

          {isLoading ? (
            <div aria-busy="true" aria-live="polite">
              <OrdersSkeleton />
            </div>
          ) : isError ? (
            <ErrorState
              message={getApiErrorMessage(error, t('orders.loadError'))}
              onRetry={() => refetch()}
              retryLabel={isFetching ? '…' : t('menu.retry')}
              isRetrying={isFetching}
            />
          ) : orders.length === 0 ? (
            <EmptyState icon={FiPackage} title={t('orders.empty')}>
              <AppLink to="/menu">{t('cart.browseMenu')}</AppLink>
            </EmptyState>
          ) : (
            <ul className="space-y-4">
              {orders.map((order, i) => (
                <OrderListCard key={order._id} order={order} index={i} />
              ))}
            </ul>
          )}
        </Container>
      </PageShell>
    </PageTransition>
  )
}

function OrdersSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} className="h-32 rounded-[var(--radius-card)]" />
      ))}
    </div>
  )
}
