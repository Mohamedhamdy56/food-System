import { useEffect, useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiLock } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { FloatingPasswordInput } from '../components/auth/FloatingPasswordInput.jsx'
import { AuthSplitShell } from '../components/auth/AuthSplitShell.jsx'
import { AuthGlassCard } from '../components/auth/AuthGlassCard.jsx'
import { AuthGradientButton } from '../components/auth/AuthGradientButton.jsx'
import { PASSWORD_RESET_TOKEN_KEY } from '../constants/storageKeys.js'
import { useAuth } from '../hooks/useAuth.js'
import { resetPasswordRequest } from '../services/auth/authApi.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import {
  validatePassword,
  validatePasswordConfirm,
} from '../utils/authValidation.js'

const RESET_HERO_IMG =
  'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&w=1200&q=80'

export function ResetPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { setAuth } = useAuth()
  const formId = useId()

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const resetToken =
    typeof sessionStorage !== 'undefined'
      ? sessionStorage.getItem(PASSWORD_RESET_TOKEN_KEY)
      : null

  useEffect(() => {
    if (!resetToken) {
      navigate('/forgot-password', { replace: true })
    }
  }, [resetToken, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    next.password = validatePassword(
      password,
      8,
      t('auth.errPasswordRequired'),
      t('auth.errPasswordWeak')
    )
    next.confirm = validatePasswordConfirm(password, confirm, t('auth.errPasswordMismatch'))
    setErrors(next)
    if (Object.values(next).some(Boolean)) return

    setLoading(true)
    try {
      const payload = await resetPasswordRequest({
        newPassword: password,
        resetToken,
      })
      const token = payload?.token
      const user = payload?.user
      sessionStorage.removeItem(PASSWORD_RESET_TOKEN_KEY)
      if (!token || !user) {
        toast.error(t('auth.errUnexpected'))
        return
      }
      setAuth(token, user)
      toast.success(t('auth.resetSuccess'))
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast.error(getApiErrorMessage(err, t('auth.resetError')))
    } finally {
      setLoading(false)
    }
  }

  if (!resetToken) return null

  return (
    <AuthSplitShell
      badge={t('auth.resetHeroBadge')}
      headline={t('auth.resetHeroHeadline')}
      sub={t('auth.resetHeroSub')}
      chip1={t('auth.heroChip1')}
      chip2={t('auth.heroChip2')}
      imageSrc={RESET_HERO_IMG}
      mobileImageSrc={`${RESET_HERO_IMG.split('?')[0]}?auto=format&fit=crop&w=900&q=80`}
      badgeIcon={FiLock}
    >
      <AuthGlassCard>
        <div className="mb-8 text-center lg:text-start">
          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-[2rem]">
            {t('auth.resetTitle')}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{t('auth.resetSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-busy={loading}>
          <FloatingPasswordInput
            id={`${formId}-new`}
            name="newPassword"
            label={t('auth.newPassword')}
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setErrors((x) => ({ ...x, password: '', confirm: '' }))
            }}
            error={errors.password}
            hint={t('auth.passwordHint')}
            disabled={loading}
          />
          <FloatingPasswordInput
            id={`${formId}-confirm`}
            name="confirmNewPassword"
            label={t('auth.confirmPassword')}
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => {
              setConfirm(e.target.value)
              setErrors((x) => ({ ...x, confirm: '' }))
            }}
            error={errors.confirm}
            disabled={loading}
          />

          <AuthGradientButton loading={loading} loadingLabel={t('auth.updatingPassword')}>
            {t('auth.savePassword')}
          </AuthGradientButton>
        </form>

        <p className="mt-10 text-center text-sm text-gray-600">
          <Link
            to="/login"
            className="font-extrabold text-[#FF7A00] underline-offset-4 transition-colors hover:underline"
          >
            ← {t('auth.backToLogin')}
          </Link>
        </p>
      </AuthGlassCard>
    </AuthSplitShell>
  )
}
