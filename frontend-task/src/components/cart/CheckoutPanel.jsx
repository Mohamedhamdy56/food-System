import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCheckout } from '../../hooks/useCheckout.js'
import { cn } from '../../utils/cn.js'

const PAYMENT = {
  COD: 'CASH_ON_DELIVERY',
  ONLINE: 'ONLINE',
}

export function CheckoutPanel({ disabled, disabledReason }) {
  const { t } = useTranslation()
  const checkout = useCheckout()
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT.COD)
  const [mockSuccess, setMockSuccess] = useState(true)

  const submit = (e) => {
    e.preventDefault()
    if (disabled || !address.trim()) return
    checkout.mutate({
      address: address.trim(),
      paymentMethod,
      ...(paymentMethod === PAYMENT.ONLINE ? { mockPaymentSuccess: mockSuccess } : {}),
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {disabled ? (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
          {disabledReason}
        </p>
      ) : null}

      <div>
        <label htmlFor="checkout-address" className="mb-2 block text-sm font-bold text-secondary">
          {t('cart.deliveryAddress')}
        </label>
        <textarea
          id="checkout-address"
          required
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={t('cart.addressPlaceholder')}
          className={cn(
            'w-full resize-y rounded-xl border border-black/[0.1] bg-white px-4 py-3 text-secondary shadow-inner',
            'placeholder:text-gray-muted focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25'
          )}
        />
      </div>

      <div>
        <label htmlFor="checkout-payment" className="mb-2 block text-sm font-bold text-secondary">
          {t('cart.paymentMethod')}
        </label>
        <select
          id="checkout-payment"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="w-full rounded-xl border border-black/[0.1] bg-white px-4 py-3 font-semibold text-secondary shadow-inner focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25"
        >
          <option value={PAYMENT.COD}>{t('cart.payCod')}</option>
          <option value={PAYMENT.ONLINE}>{t('cart.payOnline')}</option>
        </select>
      </div>

      {paymentMethod === PAYMENT.ONLINE ? (
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-black/[0.06] bg-background px-4 py-3 text-sm font-semibold text-secondary">
          <input
            type="checkbox"
            checked={mockSuccess}
            onChange={(e) => setMockSuccess(e.target.checked)}
            className="size-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          {t('cart.mockPaymentSuccess')}
        </label>
      ) : null}

      <motion.button
        type="submit"
        disabled={disabled || checkout.isPending || !address.trim()}
        className={cn(
          'flex w-full min-h-[52px] items-center justify-center rounded-full text-base font-extrabold shadow-soft-lg transition-shadow',
          disabled || !address.trim()
            ? 'cursor-not-allowed bg-gray-200 text-gray-muted'
            : 'bg-primary text-white hover:bg-primary/95 hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2'
        )}
        whileHover={disabled ? {} : { scale: 1.02 }}
        whileTap={disabled ? {} : { scale: 0.98 }}
      >
        {checkout.isPending ? (
          <span className="size-6 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          t('cart.checkout')
        )}
      </motion.button>
    </form>
  )
}
