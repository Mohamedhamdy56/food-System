import { useEffect, useMemo, useState } from 'react'
import {
  Navigate,
  Link,
  useNavigate,
} from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight, FiLock, FiPackage } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { PageTransition } from '../animations'
import { Container } from '../components/ui'
import { CheckoutProgress } from '../components/checkout/CheckoutProgress.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useCheckout } from '../hooks/useCheckout.js'
import { formatPrice } from '../utils/formatPrice.js'
import { mapServerCartToRows } from '../utils/cartMapping.js'
import { cn } from '../utils/cn.js'

const PAYMENT = {
  COD: 'CASH_ON_DELIVERY',
  ONLINE: 'ONLINE',
}

const stepVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir < 0 ? 48 : -48,
    opacity: 0,
  }),
}

export function CheckoutPage() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const navigate = useNavigate()

  const { isAuthenticated, user } = useAuth()
  const isAdmin = user?.role === 'ADMIN'

  const { data: cart, isLoading } = useCart()
  const checkout = useCheckout()

  const rows = useMemo(() => mapServerCartToRows(cart), [cart])
  const total = Number(cart?.totalPrice ?? 0)
  const itemCount = rows.reduce((n, r) => n + (Number(r.quantity) || 0), 0)

  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)

  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT.COD)
  const [mockSuccess, setMockSuccess] = useState(true)

  const go = (nextStep, dir) => {
    setDirection(dir)
    setStep(nextStep)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step])

  const handlePlaceOrder = () => {
    checkout.mutate(
      {
        address: address.trim(),
        paymentMethod,
        ...(paymentMethod === PAYMENT.ONLINE
          ? { mockPaymentSuccess: mockSuccess }
          : {}),
      },
      {
        onSuccess: () => navigate('/', { replace: true }),
      }
    )
  }

  if (!isAuthenticated) {
    return (
      <Navigate to="/login" replace state={{ from: { pathname: '/checkout' } }} />
    )
  }

  if (isAdmin) {
    return (
      <PageTransition transitionKey="checkout-admin">
        <Container className="py-16 text-center">
          <p className="text-lg font-semibold text-secondary">{t('cart.checkoutAdminOnly')}</p>
          <Link
            to="/cart"
            className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline"
          >
            <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
            {t('checkout.backToCart')}
          </Link>
        </Container>
      </PageTransition>
    )
  }

  if (!isLoading && rows.length === 0) {
    return <Navigate to="/cart" replace />
  }

  return (
    <PageTransition transitionKey="checkout">
      <div className="pb-24 pt-8 sm:pb-28 sm:pt-10">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <Link
              to="/cart"
              className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-secondary hover:text-primary"
            >
              <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
              {t('checkout.backToCart')}
            </Link>
            <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
              {t('checkout.title')}
            </h1>
            <p className="mt-2 text-gray-text">{t('checkout.subtitle')}</p>
          </motion.div>

          <CheckoutProgress currentStep={step} totalSteps={3} />

          {isLoading ? (
            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="h-72 animate-pulse rounded-[var(--radius-card)] bg-gray-100" />
              <div className="h-96 animate-pulse rounded-[var(--radius-card)] bg-gray-100" />
            </div>
          ) : (
            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
              <div className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-lg sm:p-8">
                <AnimatePresence mode="wait" custom={direction}>
                  {step === 1 ? (
                    <motion.section
                      key="step1"
                      role="tabpanel"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-3 text-primary">
                        <FiPackage className="size-6 shrink-0" aria-hidden />
                        <h2 className="text-xl font-extrabold text-secondary">
                          {t('checkout.deliveryHeading')}
                        </h2>
                      </div>
                      <p className="text-sm text-gray-text">{t('checkout.deliveryHint')}</p>
                      <div>
                        <label
                          htmlFor="checkout-address-main"
                          className="mb-2 block text-sm font-bold text-secondary"
                        >
                          {t('cart.deliveryAddress')}
                        </label>
                        <textarea
                          id="checkout-address-main"
                          rows={5}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder={t('cart.addressPlaceholder')}
                          className={cn(
                            'w-full resize-y rounded-xl border border-black/[0.1] bg-white px-4 py-3 text-secondary shadow-inner',
                            'placeholder:text-gray-muted focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25'
                          )}
                        />
                      </div>
                      <motion.button
                        type="button"
                        disabled={!address.trim()}
                        onClick={() => go(2, 1)}
                        className={cn(
                          'flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full font-extrabold shadow-soft-lg sm:w-auto sm:px-10',
                          !address.trim()
                            ? 'cursor-not-allowed bg-gray-200 text-gray-muted'
                            : 'bg-primary text-white hover:bg-primary/95'
                        )}
                        whileHover={!address.trim() ? {} : { scale: 1.02 }}
                        whileTap={!address.trim() ? {} : { scale: 0.98 }}
                      >
                        {t('checkout.next')}
                        <FiArrowRight className="size-5 rtl:rotate-180" aria-hidden />
                      </motion.button>
                    </motion.section>
                  ) : null}

                  {step === 2 ? (
                    <motion.section
                      key="step2"
                      role="tabpanel"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-3 text-primary">
                        <FiLock className="size-6 shrink-0" aria-hidden />
                        <h2 className="text-xl font-extrabold text-secondary">
                          {t('checkout.paymentHeading')}
                        </h2>
                      </div>

                      <fieldset className="space-y-3">
                        <legend className="sr-only">{t('cart.paymentMethod')}</legend>
                        <PaymentOption
                          selected={paymentMethod === PAYMENT.COD}
                          onSelect={() => setPaymentMethod(PAYMENT.COD)}
                          title={t('cart.payCod')}
                          description={t('checkout.payCodHint')}
                        />
                        <PaymentOption
                          selected={paymentMethod === PAYMENT.ONLINE}
                          onSelect={() => setPaymentMethod(PAYMENT.ONLINE)}
                          title={t('cart.payOnline')}
                          description={t('checkout.payOnlineHint')}
                        />
                      </fieldset>

                      {paymentMethod === PAYMENT.ONLINE ? (
                        <motion.label
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/[0.08] bg-background px-4 py-4 text-sm font-semibold text-secondary"
                        >
                          <input
                            type="checkbox"
                            checked={mockSuccess}
                            onChange={(e) => setMockSuccess(e.target.checked)}
                            className="mt-1 size-4 rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <span>{t('cart.mockPaymentSuccess')}</span>
                        </motion.label>
                      ) : null}

                      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                        <motion.button
                          type="button"
                          onClick={() => go(1, -1)}
                          className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-black/[0.12] bg-white px-8 font-bold text-secondary shadow-soft hover:bg-black/[0.02]"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
                          {t('checkout.back')}
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={() => go(3, 1)}
                          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-primary px-8 font-extrabold text-white shadow-soft-lg sm:flex-initial"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {t('checkout.next')}
                          <FiArrowRight className="size-5 rtl:rotate-180" aria-hidden />
                        </motion.button>
                      </div>
                    </motion.section>
                  ) : null}

                  {step === 3 ? (
                    <motion.section
                      key="step3"
                      role="tabpanel"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-6"
                    >
                      <h2 className="text-xl font-extrabold text-secondary">
                        {t('checkout.reviewHeading')}
                      </h2>

                      <div className="rounded-xl border border-black/[0.06] bg-background/80 p-4 text-sm">
                        <p className="font-bold text-secondary">{t('checkout.reviewAddress')}</p>
                        <p className="mt-2 whitespace-pre-wrap leading-relaxed text-gray-text">
                          {address.trim()}
                        </p>
                      </div>

                      <div className="rounded-xl border border-black/[0.06] bg-background/80 p-4 text-sm">
                        <p className="font-bold text-secondary">{t('checkout.reviewPayment')}</p>
                        <p className="mt-2 font-semibold text-gray-text">
                          {paymentMethod === PAYMENT.COD
                            ? t('cart.payCod')
                            : t('cart.payOnline')}
                          {paymentMethod === PAYMENT.ONLINE ? (
                            <span className="ms-2 text-gray-muted">
                              ({mockSuccess ? t('checkout.mockSuccessYes') : t('checkout.mockSuccessNo')})
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                        <motion.button
                          type="button"
                          onClick={() => go(2, -1)}
                          disabled={checkout.isPending}
                          className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-black/[0.12] bg-white px-8 font-bold text-secondary shadow-soft disabled:opacity-50"
                          whileHover={checkout.isPending ? {} : { scale: 1.02 }}
                          whileTap={checkout.isPending ? {} : { scale: 0.98 }}
                        >
                          <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
                          {t('checkout.back')}
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={handlePlaceOrder}
                          disabled={checkout.isPending || !address.trim()}
                          className={cn(
                            'flex min-h-[56px] flex-1 items-center justify-center gap-2 rounded-full px-8 font-extrabold shadow-soft-xl sm:flex-initial sm:min-w-[240px]',
                            checkout.isPending || !address.trim()
                              ? 'cursor-not-allowed bg-gray-200 text-gray-muted'
                              : 'bg-primary text-white hover:bg-primary/95'
                          )}
                          whileHover={
                            checkout.isPending || !address.trim() ? {} : { scale: 1.02 }
                          }
                          whileTap={
                            checkout.isPending || !address.trim() ? {} : { scale: 0.98 }
                          }
                        >
                          {checkout.isPending ? (
                            <span className="size-6 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          ) : null}
                          {t('checkout.placeOrder')}
                        </motion.button>
                      </div>
                    </motion.section>
                  ) : null}
                </AnimatePresence>
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <motion.div
                  layout
                  className="rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft-xl"
                >
                  <h3 className="text-lg font-extrabold text-secondary">
                    {t('checkout.sidebarTitle')}
                  </h3>
                  <p className="mt-1 text-sm text-gray-muted">
                    {t('checkout.sidebarItems', { count: itemCount })}
                  </p>

                  <ul className="mt-6 max-h-[min(320px,40vh)] space-y-4 overflow-y-auto border-t border-black/[0.06] pt-6">
                    {rows.map((row) => (
                      <motion.li
                        key={row.productId}
                        layout
                        className="flex gap-3 text-sm"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-secondary">{row.name}</p>
                          <p className="text-xs text-gray-muted" dir="rtl">
                            {row.arabicName}
                          </p>
                          <p className="mt-1 text-xs text-gray-muted">
                            × {row.quantity}
                          </p>
                        </div>
                        <motion.span
                          key={row.lineTotal}
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 1 }}
                          className="shrink-0 font-bold tabular-nums text-secondary"
                        >
                          {formatPrice(row.lineTotal, locale)}
                        </motion.span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-6 flex justify-between border-t border-black/[0.06] pt-6 text-lg font-extrabold">
                    <span className="text-secondary">{t('cart.subtotal')}</span>
                    <motion.span
                      key={total}
                      initial={{ scale: 0.92, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      className="text-primary tabular-nums"
                    >
                      {formatPrice(total, locale)}
                    </motion.span>
                  </div>
                </motion.div>
              </aside>
            </div>
          )}
        </Container>
      </div>
    </PageTransition>
  )
}

function PaymentOption({ selected, onSelect, title, description }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className={cn(
        'w-full rounded-xl border-2 p-4 text-start transition-colors',
        selected
          ? 'border-primary bg-primary/5 shadow-soft'
          : 'border-black/[0.08] bg-white hover:border-primary/30'
      )}
      whileTap={{ scale: 0.99 }}
      layout
    >
      <span className="flex items-start gap-3">
        <span
          className={cn(
            'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2',
            selected ? 'border-primary bg-primary' : 'border-gray-300 bg-white'
          )}
          aria-hidden
        >
          {selected ? (
            <span className="size-2 rounded-full bg-white" />
          ) : null}
        </span>
        <span>
          <span className="block font-bold text-secondary">{title}</span>
          <span className="mt-1 block text-sm font-medium text-gray-muted">
            {description}
          </span>
        </span>
      </span>
    </motion.button>
  )
}
