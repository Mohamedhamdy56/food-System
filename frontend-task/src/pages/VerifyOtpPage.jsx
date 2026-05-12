import { useEffect, useId, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiKey, FiShield } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { FloatingTextInput } from '../components/auth/FloatingTextInput.jsx'
import { AuthSplitShell } from '../components/auth/AuthSplitShell.jsx'
import { AuthGlassCard } from '../components/auth/AuthGlassCard.jsx'
import { AuthGradientButton } from '../components/auth/AuthGradientButton.jsx'
import { PASSWORD_RESET_TOKEN_KEY } from '../constants/storageKeys.js'
import { verifyOtpRequest } from '../services/auth/authApi.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import { validateOtp } from '../utils/authValidation.js'

const OTP_HERO_IMG =
  'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80'

export function VerifyOtpPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const formId = useId()
  const emailFromState = location.state?.email

  const [otp, setOtp] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!emailFromState) {
      navigate('/forgot-password', { replace: true })
    }
  }, [emailFromState, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    const oErr = validateOtp(otp, t('auth.errOtpInvalid'))
    setErrors({ otp: oErr })
    if (oErr) return

    setLoading(true)
    try {
      const payload = await verifyOtpRequest({
        email: emailFromState,
        otp: otp.trim(),
      })
      const resetToken = payload?.resetToken
      if (!resetToken) {
        toast.error(t('auth.errUnexpected'))
        return
      }
      sessionStorage.setItem(PASSWORD_RESET_TOKEN_KEY, resetToken)
      toast.success(t('auth.otpVerified'))
      navigate('/reset-password', { replace: true })
    } catch (err) {
      toast.error(getApiErrorMessage(err, t('auth.otpError')))
    } finally {
      setLoading(false)
    }
  }

  if (!emailFromState) return null

  return (
    <AuthSplitShell
      badge={t('auth.otpHeroBadge')}
      headline={t('auth.otpHeroHeadline')}
      sub={t('auth.otpHeroSub')}
      chip1={t('auth.heroChip1')}
      chip2={t('auth.heroChip2')}
      imageSrc={OTP_HERO_IMG}
      mobileImageSrc={`${OTP_HERO_IMG.split('?')[0]}?auto=format&fit=crop&w=900&q=80`}
      badgeIcon={FiShield}
    >
      <AuthGlassCard>
        <div className="mb-8 text-center lg:text-start">
          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-[2rem]">
            {t('auth.otpTitle')}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{t('auth.otpSubtitle')}</p>
        </div>

        <p className="mb-6 rounded-[20px] border border-gray-200/90 bg-white/70 px-4 py-3 text-sm font-medium text-[#1F2937] shadow-inner backdrop-blur-sm">
          <span className="text-gray-500">{t('auth.otpSentTo')} </span>
          <span className="break-all font-bold">{emailFromState}</span>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-busy={loading}>
          <FloatingTextInput
            id={`${formId}-otp`}
            name="otp"
            label={t('auth.otpLabel')}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            value={otp}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, '').slice(0, 6)
              setOtp(v)
              setErrors({})
            }}
            error={errors.otp}
            hint={t('auth.otpHint')}
            disabled={loading}
            Icon={FiKey}
            className="font-mono tracking-[0.2em]"
          />

          <AuthGradientButton loading={loading} loadingLabel={t('auth.verifying')}>
            {t('auth.verifyOtp')}
          </AuthGradientButton>
        </form>

        <div className="mt-10 space-y-4 text-center text-sm">
          <Link
            to="/forgot-password"
            className="block font-semibold text-[#FF7A00] underline-offset-4 transition-colors hover:underline"
          >
            {t('auth.useDifferentEmail')}
          </Link>
          <Link
            to="/login"
            className="block font-extrabold text-[#1F2937]/80 underline-offset-4 transition-colors hover:underline"
          >
            ← {t('auth.backToLogin')}
          </Link>
        </div>
      </AuthGlassCard>
    </AuthSplitShell>
  )
}
