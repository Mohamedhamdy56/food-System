import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FiUser } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { FloatingEmailInput } from '../components/auth/FloatingEmailInput.jsx'
import { FloatingPasswordInput } from '../components/auth/FloatingPasswordInput.jsx'
import { FloatingTextInput } from '../components/auth/FloatingTextInput.jsx'
import { SocialLoginButtons } from '../components/auth/SocialLoginButtons.jsx'
import { AuthSplitShell } from '../components/auth/AuthSplitShell.jsx'
import { AuthGlassCard } from '../components/auth/AuthGlassCard.jsx'
import { AuthGradientButton } from '../components/auth/AuthGradientButton.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { registerRequest } from '../services/auth/authApi.js'
import { getApiErrorMessage } from '../utils/apiError.js'
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePasswordConfirm,
} from '../utils/authValidation.js'

const REGISTER_HERO_IMG =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80'

export function RegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { setAuth } = useAuth()
  const formId = useId()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    next.name = validateName(name, t('auth.errNameRequired'), t('auth.errNameShort'))
    next.email = validateEmail(email, t('auth.errEmailRequired'), t('auth.errEmailInvalid'))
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
      const payload = await registerRequest({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      const token = payload?.token
      const user = payload?.user
      if (!token || !user) {
        toast.error(t('auth.errUnexpected'))
        return
      }
      setAuth(token, user)
      toast.success(t('auth.registerSuccess'))
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast.error(getApiErrorMessage(err, t('auth.registerError')))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthSplitShell
      badge={t('auth.registerHeroBadge')}
      headline={t('auth.registerHeroHeadline')}
      sub={t('auth.registerHeroSub')}
      chip1={t('auth.heroChip1')}
      chip2={t('auth.heroChip2')}
      imageSrc={REGISTER_HERO_IMG}
      mobileImageSrc={`${REGISTER_HERO_IMG.split('?')[0]}?auto=format&fit=crop&w=900&q=80`}
    >
      <AuthGlassCard>
        <div className="mb-8 text-center lg:text-start">
          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-[2rem]">
            {t('auth.registerTitle')}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{t('auth.registerSubtitle')}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
          aria-busy={loading}
          noValidate
        >
          <FloatingTextInput
            id={`${formId}-name`}
            name="name"
            label={t('auth.name')}
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setErrors((x) => ({ ...x, name: '' }))
            }}
            error={errors.name}
            disabled={loading}
            Icon={FiUser}
          />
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
            name="password"
            label={t('auth.password')}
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
            name="confirmPassword"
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

          <AuthGradientButton loading={loading} loadingLabel={t('auth.creatingAccount')}>
            {t('auth.createAccount')}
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
          {t('auth.haveAccount')}{' '}
          <Link
            to="/login"
            className="font-extrabold text-[#FF7A00] underline-offset-4 transition-colors hover:underline"
          >
            {t('auth.signIn')}
          </Link>
        </p>
      </AuthGlassCard>
    </AuthSplitShell>
  )
}
