import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiShield } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { FloatingEmailInput } from '../components/auth/FloatingEmailInput.jsx'
import { AuthSplitShell } from '../components/auth/AuthSplitShell.jsx'
import { AuthGlassCard } from '../components/auth/AuthGlassCard.jsx'
import { AuthGradientButton } from '../components/auth/AuthGradientButton.jsx'
import { forgotPasswordRequest } from '../services/auth/authApi.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { validateEmail } from '../utils/authValidation.js'

const FORGOT_HERO_IMG =
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80'

export function ForgotPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const formId = useId()
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const emErr = validateEmail(email, t('auth.errEmailRequired'), t('auth.errEmailInvalid'))
    setErrors({ email: emErr })
    if (emErr) return

    setLoading(true)
    try {
      const payload = await forgotPasswordRequest({ email: email.trim() })
      const msg = payload?.message || t('auth.forgotGeneric')
      toast.success(msg)
      navigate('/verify-otp', { replace: true, state: { email: email.trim() } })
    } catch (err) {
      toast.error(getApiErrorMessage(err, t('auth.forgotError')))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthSplitShell
      badge={t('auth.forgotHeroBadge')}
      headline={t('auth.forgotHeroHeadline')}
      sub={t('auth.forgotHeroSub')}
      chip1={t('auth.heroChip1')}
      chip2={t('auth.heroChip2')}
      imageSrc={FORGOT_HERO_IMG}
      mobileImageSrc={`${FORGOT_HERO_IMG.split('?')[0]}?auto=format&fit=crop&w=900&q=80`}
      badgeIcon={FiShield}
    >
      <AuthGlassCard>
        <div className="mb-8 text-center lg:text-start">
          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-[2rem]">
            {t('auth.forgotTitle')}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{t('auth.forgotSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-busy={loading}>
          <FloatingEmailInput
            id={`${formId}-email`}
            label={t('auth.email')}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors({})
            }}
            error={errors.email}
            disabled={loading}
          />

          <AuthGradientButton loading={loading} loadingLabel={t('auth.sending')}>
            {t('auth.sendResetLink')}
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
