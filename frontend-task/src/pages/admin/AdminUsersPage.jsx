import { motion } from 'framer-motion'
import { FiUsers, FiUserCheck, FiShield } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { useAdminDashboard } from '../../hooks/useAdminDashboard.js'
import { StatCard } from '../../components/admin/StatCard.jsx'
export function AdminUsersPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const { data, isLoading, isError, error, refetch } = useAdminDashboard()

  if (isLoading) {
    return (
      <div>
        <TitleBlock />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="h-36 animate-pulse rounded-2xl bg-zinc-100" />
          <div className="h-36 animate-pulse rounded-2xl bg-zinc-100" />
        </div>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div>
        <TitleBlock />
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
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

  const customers = data.usersCount ?? 0

  return (
    <div className="space-y-10">
      <TitleBlock />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          index={0}
          title={t('admin.users.registeredCustomers')}
          value={customers.toLocaleString(locale)}
          subtitle={t('admin.users.registeredHint')}
          icon={FiUsers}
          accent="sky"
        />
        <StatCard
          index={1}
          title={t('admin.users.adminAccess')}
          value={t('admin.users.youAreAdmin')}
          subtitle={t('admin.users.adminHint')}
          icon={FiShield}
          accent="primary"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-dashed border-zinc-200 bg-white p-8 shadow-sm"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <FiUserCheck className="size-6" aria-hidden />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-zinc-900">
              {t('admin.users.insightsTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
              {t('admin.users.insightsBody')}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function TitleBlock() {
  const { t } = useTranslation()
  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
        {t('admin.usersTitle')}
      </h1>
      <p className="mt-2 text-zinc-500">{t('admin.usersSubtitle')}</p>
    </div>
  )
}
