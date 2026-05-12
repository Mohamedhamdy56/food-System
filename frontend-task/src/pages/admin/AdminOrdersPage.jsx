import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { ALL_ORDER_STATUSES } from '../../constants/orderPipeline.js'
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js'
import { useAdminOrders } from '../../hooks/useAdminOrders.js'
import { useOrderStatusMutation } from '../../hooks/useOrderStatusMutation.js'
import { AdminPagination } from '../../components/admin/AdminPagination.jsx'
import { TableSkeleton } from '../../components/admin/AdminSkeletons.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import { cn } from '../../utils/cn.js'

const PAGE_SIZE = 10

export function AdminOrdersPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const debouncedSearch = useDebouncedValue(search, 350)

  const filters = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(statusFilter ? { orderStatus: statusFilter } : {}),
    }),
    [page, debouncedSearch, statusFilter]
  )

  const { data, isLoading, isFetching } = useAdminOrders(filters)
  const mutation = useOrderStatusMutation()

  const items = data?.items ?? []
  const pagination = data?.pagination ?? {}
  const pages = pagination.pages ?? 0
  const total = pagination.total ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
          {t('admin.ordersTitle')}
        </h1>
        <p className="mt-2 text-zinc-500">{t('admin.ordersSubtitle')}</p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="relative flex-1">
          <FiSearch className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            placeholder={t('admin.searchOrders')}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="w-full rounded-2xl border border-zinc-200 bg-white py-3 ps-12 pe-4 text-sm font-medium text-zinc-900 shadow-sm outline-none ring-zinc-200 transition placeholder:text-zinc-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setPage(1)
            }}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-800 shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">{t('admin.allStatuses')}</option>
            {ALL_ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {t(`orders.status.${s}`, { defaultValue: s })}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton rows={8} cols={5} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-start text-sm">
              <thead className="bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-4 py-3">{t('admin.table.customer')}</th>
                  <th className="px-4 py-3">{t('admin.table.total')}</th>
                  <th className="px-4 py-3">{t('admin.table.payment')}</th>
                  <th className="px-4 py-3">{t('admin.table.status')}</th>
                  <th className="px-4 py-3">{t('admin.table.date')}</th>
                  <th className="px-4 py-3">{t('admin.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {items.map((order) => {
                  const u = order.user
                  const email =
                    typeof u === 'object' && u?.email ? u.email : '—'
                  const total = Number(order.totalPrice) || 0
                  const st = order.orderStatus ?? 'PENDING'
                  const created = order.createdAt
                    ? new Date(order.createdAt).toLocaleString(locale)
                    : '—'
                  const pay = order.paymentMethod ?? '—'
                  return (
                    <tr key={order._id} className="hover:bg-zinc-50/80">
                      <td className="px-4 py-3 font-medium text-zinc-800">{email}</td>
                      <td className="px-4 py-3 tabular-nums font-semibold">
                        {formatPrice(total, locale)}
                      </td>
                      <td className="px-4 py-3 text-zinc-600">{pay}</td>
                      <td className="px-4 py-3">
                        <select
                          value={st}
                          disabled={mutation.isPending}
                          onChange={(e) =>
                            mutation.mutate({
                              orderId: order._id,
                              orderStatus: e.target.value,
                            })
                          }
                          className={cn(
                            'max-w-[180px] rounded-xl border border-zinc-200 bg-white px-2 py-1.5 text-xs font-bold outline-none focus:border-primary focus:ring-2 focus:ring-primary/20',
                            mutation.isPending && 'opacity-60'
                          )}
                        >
                          {ALL_ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {t(`orders.status.${s}`, { defaultValue: s })}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-zinc-500">{created}</td>
                      <td className="px-4 py-3 font-mono text-xs text-zinc-400">
                        {String(order._id).slice(-8)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {items.length === 0 ? (
            <p className="py-16 text-center text-zinc-500">{t('admin.ordersEmpty')}</p>
          ) : null}
          <div className="border-t border-zinc-100 px-4 py-4">
            <AdminPagination
              page={pagination.page ?? page}
              pages={pages}
              total={total}
              limit={pagination.limit ?? PAGE_SIZE}
              onPageChange={setPage}
              disabled={isFetching}
            />
          </div>
        </motion.div>
      )}
    </div>
  )
}
