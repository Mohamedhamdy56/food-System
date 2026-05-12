import { Outlet, Link, useLocation } from 'react-router-dom'
import { LanguageSwitcher } from '../components/common/LanguageSwitcher.jsx'
import { useLanguage } from '../hooks/useLanguage.js'

export function AuthLayout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const authFullBleed = ['/login', '/register', '/forgot-password', '/verify-otp', '/reset-password'].includes(
    pathname
  )

  if (authFullBleed) {
    return (
      <div className="min-h-dvh bg-[#FFF7ED]">
        <Outlet />
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/" className="text-lg font-bold text-secondary">
          ← {t('nav.home')}
        </Link>
        <LanguageSwitcher />
      </header>
      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <Outlet />
      </div>
    </div>
  )
}
