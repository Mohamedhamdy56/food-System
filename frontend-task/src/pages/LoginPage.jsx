import { useId, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { FloatingEmailInput } from '../components/auth/FloatingEmailInput.jsx'
import { FloatingPasswordInput } from '../components/auth/FloatingPasswordInput.jsx'
import { SocialLoginButtons } from '../components/auth/SocialLoginButtons.jsx'
import { AuthSplitShell } from '../components/auth/AuthSplitShell.jsx'
import { AuthGlassCard } from '../components/auth/AuthGlassCard.jsx'
import { AuthGradientButton } from '../components/auth/AuthGradientButton.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { loginRequest } from '../services/auth/authApi.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { validateEmail } from '../utils/authValidation.js'

const REMEMBER_EMAIL_KEY = 'food-order-login-email'
const LOGIN_HERO_IMG =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80'

export function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { setAuth } = useAuth()
  const formId = useId()

  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem(REMEMBER_EMAIL_KEY) ?? ''
    } catch {
      return ''
    }
  })
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return Boolean(localStorage.getItem(REMEMBER_EMAIL_KEY))
    } catch {
      return false
    }
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const from = location.state?.from?.pathname || '/dashboard'

  async function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    next.email = validateEmail(email, t('auth.errEmailRequired'), t('auth.errEmailInvalid'))
    next.password = !String(password ?? '').length ? t('auth.errPasswordRequired') : ''
    setErrors(next)
    if (next.email || next.password) return

    setLoading(true)
    try {
      const payload = await loginRequest({ email: email.trim(), password })
      const token = payload?.token
      const user = payload?.user
      if (!token || !user) {
        toast.error(t('auth.errUnexpected'))
        return
      }
      try {
        if (rememberMe) {
          localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim())
        } else {
          localStorage.removeItem(REMEMBER_EMAIL_KEY)
        }
      } catch {
        /* ignore */
      }
      setAuth(token, user)
      toast.success(t('auth.loginSuccess'))
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(getApiErrorMessage(err, t('auth.loginError')))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthSplitShell
      badge={t('auth.heroBadge')}
      headline={t('auth.heroHeadline')}
      sub={t('auth.heroSub')}
      chip1={t('auth.heroChip1')}
      chip2={t('auth.heroChip2')}
      imageSrc={LOGIN_HERO_IMG}
      mobileImageSrc={`${LOGIN_HERO_IMG.split('?')[0]}?auto=format&fit=crop&w=900&q=80`}
    >
      <AuthGlassCard>
        <div className="mb-8 text-center lg:text-start">
          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-[2rem]">
            {t('auth.loginTitle')}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{t('auth.loginSubtitle')}</p>
        </div>

        <form
          id={formId}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
          aria-busy={loading}
        >
          <FloatingEmailInput
            id={`${formId}-email`}
            label={t('auth.email')}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors((x) => ({ ...x, email: '' }))
            }}
            error={errors.email}
            disabled={loading}
          />
          <FloatingPasswordInput
            id={`${formId}-password`}
            label={t('auth.password')}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setErrors((x) => ({ ...x, password: '' }))
            }}
            error={errors.password}
            disabled={loading}
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer select-none items-center gap-3 text-sm font-semibold text-[#1F2937]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="size-[18px] rounded-md border-gray-300 text-[#FF7A00] focus:ring-[#FF7A00]/35"
              />
              {t('auth.rememberMe')}
            </label>
            <Link
              to="/forgot-password"
              className="text-sm font-bold text-[#FF7A00] underline-offset-4 transition-colors hover:underline sm:text-end"
            >
              {t('auth.forgotLink')}
            </Link>
          </div>

          <AuthGradientButton loading={loading} loadingLabel={t('auth.signingIn')}>
            {t('auth.signIn')}
          </AuthGradientButton>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center" aria-hidden>
            <span className="w-full border-t border-gray-200/90" />
          </div>
          <div className="relative flex justify-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
            <span className="bg-white/80 px-4 backdrop-blur-sm">{t('auth.orContinue')}</span>
          </div>
        </div>

        <SocialLoginButtons />

        <p className="mt-10 text-center text-sm text-gray-600">
          {t('auth.noAccount')}{' '}
          <Link
            to="/register"
            className="font-extrabold text-[#FF7A00] underline-offset-4 transition-colors hover:underline"
          >
            {t('auth.registerCta')}
          </Link>
        </p>
      </AuthGlassCard>
    </AuthSplitShell>
  )
}
