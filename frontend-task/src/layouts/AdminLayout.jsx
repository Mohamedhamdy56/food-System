import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { FiMenu } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { AdminSidebar } from '../components/admin/AdminSidebar.jsx'

export function AdminLayout() {
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-dvh bg-zinc-50">
      <AdminSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      <div className="flex min-h-dvh min-w-0 flex-1 flex-col lg:ps-[260px]">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-zinc-200/80 bg-white/95 px-4 backdrop-blur-md lg:hidden">
          <motion.button
            type="button"
            aria-label={t('admin.openMenu')}
            className="flex size-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-md"
            whileTap={{ scale: 0.96 }}
            onClick={() => setMobileOpen(true)}
          >
            <FiMenu className="size-5" />
          </motion.button>
          <Link to="/admin" className="font-bold text-zinc-900">
            {t('admin.panelTitle')}
          </Link>
        </header>

        <main className="flex-1 overflow-x-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
