import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'

export function CheckoutProgress({ currentStep, totalSteps = 3 }) {
  const { t } = useTranslation()

  const labels = [
    t('checkout.stepAddress'),
    t('checkout.stepPayment'),
    t('checkout.stepReview'),
  ]

  return (
    <nav aria-label={t('checkout.progressLabel')} className="w-full">
      <div className="flex items-start gap-2 sm:gap-4">
        {labels.map((label, index) => {
          const stepNum = index + 1
          const complete = stepNum < currentStep
          const active = stepNum === currentStep

          return (
            <div key={label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <div className="flex w-full items-center gap-2">
                {index > 0 ? (
                  <div
                    className={cn(
                      'h-0.5 min-w-[12px] flex-1 rounded-full',
                      stepNum <= currentStep ? 'bg-primary/80' : 'bg-black/[0.08]'
                    )}
                    aria-hidden
                  />
                ) : (
                  <span className="min-w-[12px] flex-1 sm:max-w-[24px]" aria-hidden />
                )}
                <motion.span
                  layout
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold shadow-soft transition-colors',
                    complete && 'bg-primary text-white',
                    active && !complete && 'bg-primary text-white ring-4 ring-primary/25',
                    !complete && !active && 'border-2 border-black/[0.1] bg-white text-gray-muted'
                  )}
                  animate={{ scale: active ? 1.06 : 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                >
                  {complete ? '✓' : stepNum}
                </motion.span>
                {index < totalSteps - 1 ? (
                  <div
                    className={cn(
                      'h-0.5 min-w-[12px] flex-1 rounded-full',
                      complete ? 'bg-primary/80' : 'bg-black/[0.08]'
                    )}
                    aria-hidden
                  />
                ) : (
                  <span className="min-w-[12px] flex-1 sm:max-w-[24px]" aria-hidden />
                )}
              </div>
              <span
                className={cn(
                  'max-w-[120px] text-center text-[11px] font-bold leading-tight sm:max-w-none sm:text-sm',
                  active ? 'text-secondary' : 'text-gray-muted'
                )}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-8 h-2 overflow-hidden rounded-full bg-black/[0.06] sm:mt-10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={false}
          animate={{
            width: `${((currentStep - 1) / Math.max(1, totalSteps - 1)) * 100}%`,
          }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
        />
      </div>
    </nav>
  )
}
