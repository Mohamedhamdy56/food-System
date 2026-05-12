import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { motion } from 'framer-motion'
import { FiShoppingBag, FiUsers, FiTrendingUp, FiAlertCircle } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useAdminDashboard } from '../../hooks/useAdminDashboard.js'
import { StatCard } from '../../components/admin/StatCard.jsx'
import { DashboardSkeleton } from '../../components/admin/AdminSkeletons.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

const PIE_COLORS = ['#22c55e', '#ff7a00', '#ef4444']

export function AdminDashboardPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const { data, isLoading, isError, error, refetch } = useAdminDashboard()

  if (isLoading) {
    return (
      <div>
        <PageTitle />
        <DashboardSkeleton />
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div>
        <PageTitle />
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-800">
            {error?.response?.data?.message || error?.message || t('admin.loadError')}
          </p>
          <button
            type="button"
            className="mt-4 rounded-full bg-red-700 px-6 py-2 text-sm font-bold text-white"
            onClick={() => refetch()}
          >
            {t('menu.retry')}
          </button>
        </div>
      </div>
    )
  }

  const usersCount = data.usersCount ?? 0
  const ordersCount = data.ordersCount ?? 0
  const rev = data.revenue ?? {}
  const delivered = Number(rev.delivered) || 0
  const nonCancelled = Number(rev.nonCancelled) || 0
  const cancelled = Number(rev.cancelled) || 0
  const pipeline = Math.max(0, nonCancelled - delivered)

  const barData = [
    { name: t('admin.chart.customers'), value: usersCount },
    { name: t('admin.chart.ordersAxis'), value: ordersCount },
  ]

  const pieDataRaw = [
    { name: t('admin.chart.deliveredRev'), value: delivered },
    { name: t('admin.chart.pipelineRev'), value: pipeline },
    { name: t('admin.chart.cancelledRev'), value: cancelled },
  ]
  const pieData = pieDataRaw.filter((d) => d.value > 0)

  const recent = Array.isArray(data.recentOrders) ? data.recentOrders : []

  return (
    <div className="space-y-10">
      <PageTitle />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          index={0}
          title={t('admin.stats.customers')}
          value={usersCount.toLocaleString(locale)}
          subtitle={t('admin.stats.customersHint')}
          icon={FiUsers}
          accent="sky"
        />
        <StatCard
          index={1}
          title={t('admin.stats.orders')}
          value={ordersCount.toLocaleString(locale)}
          subtitle={t('admin.stats.ordersHint')}
          icon={FiShoppingBag}
          accent="primary"
        />
        <StatCard
          index={2}
          title={t('admin.stats.revenueDelivered')}
          value={formatPrice(delivered, locale)}
          subtitle={t('admin.stats.revenueDeliveredHint')}
          icon={FiTrendingUp}
          accent="emerald"
        />
        <StatCard
          index={3}
          title={t('admin.stats.revenueCancelled')}
          value={formatPrice(cancelled, locale)}
          subtitle={t('admin.stats.revenueCancelledHint')}
          icon={FiAlertCircle}
          accent="rose"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm"
        >
          <h2 className="mb-4 text-lg font-extrabold text-zinc-900">
            {t('admin.chart.activity')}
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#71717a" />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} stroke="#71717a" />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 122, 0, 0.08)' }}
                  formatter={(v) => [v, t('admin.chart.count')]}
                />
                <Bar dataKey="value" fill="#ff7a00" radius={[8, 8, 0, 0]} maxBarSize={56} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm"
        >
          <h2 className="mb-4 text-lg font-extrabold text-zinc-900">
            {t('admin.chart.revenueMix')}
          </h2>
          <div className="h-72 w-full">
            {pieData.length === 0 ? (
              <p className="flex h-full items-center justify-center text-sm text-zinc-500">
                {t('admin.chart.noRevenue')}
              </p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={2}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) =>
                      formatPrice(Number(value) || 0, locale)
                    }
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.section>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-sm"
      >
        <div className="border-b border-zinc-100 px-5 py-4">
          <h2 className="text-lg font-extrabold text-zinc-900">
            {t('admin.recentOrders')}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[640px] w-full text-start text-sm">
            <thead className="bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-5 py-3">{t('admin.table.customer')}</th>
                <th className="px-5 py-3">{t('admin.table.total')}</th>
                <th className="px-5 py-3">{t('admin.table.status')}</th>
                <th className="px-5 py-3">{t('admin.table.date')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {recent.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-zinc-500">
                    {t('admin.noRecentOrders')}
                  </td>
                </tr>
              ) : (
                recent.map((order) => {
                  const u = order.user
                  const email =
                    typeof u === 'object' && u?.email ? u.email : '—'
                  const total = Number(order.totalPrice) || 0
                  const st = order.orderStatus ?? '—'
                  const created = order.createdAt
                    ? new Date(order.createdAt).toLocaleString(locale)
                    : '—'
                  return (
                    <tr key={order._id} className="hover:bg-zinc-50/80">
                      <td className="px-5 py-3 font-medium text-zinc-800">{email}</td>
                      <td className="px-5 py-3 tabular-nums font-semibold text-zinc-900">
                        {formatPrice(total, locale)}
                      </td>
                      <td className="px-5 py-3">
                        <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                          {st}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-zinc-500">{created}</td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  )
}

function PageTitle() {
  const { t } = useTranslation()
  return (
    <div className="mb-2">
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
        {t('admin.dashboardTitle')}
      </h1>
      <p className="mt-2 max-w-2xl text-zinc-500">{t('admin.dashboardSubtitle')}</p>
    </div>
  )
}
