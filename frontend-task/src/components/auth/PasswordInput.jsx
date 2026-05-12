import { forwardRef, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { cn } from '../../utils/cn.js'

const fieldBase =
  'w-full rounded-[var(--radius-input)] border bg-surface py-3 pe-12 ps-4 text-gray-dark placeholder:text-gray-muted transition-[box-shadow,border-color,transform] duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25'

export const PasswordInput = forwardRef(function PasswordInput(
  { label, error, hint, id, className, containerClassName, onFocus, onBlur, ...props },
  ref
) {
  const { t } = useTranslation()
  const autoId = useId()
  const inputId = id || props.name || `pwd-${autoId}`
  const [visible, setVisible] = useState(false)
  const [focused, setFocused] = useState(false)

  return (
    <div className={cn('w-full', containerClassName)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-semibold text-secondary"
        >
          {label}
        </label>
      ) : null}
      <motion.div
        className="relative"
        animate={{
          scale: focused ? 1.01 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <input
          ref={ref}
          id={inputId}
          autoComplete={props.autoComplete ?? 'current-password'}
          type={visible ? 'text' : 'password'}
          className={cn(
            fieldBase,
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-400/30'
              : 'border-gray-200',
            className
          )}
          onFocus={(e) => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          className="absolute end-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-gray-muted transition-colors hover:bg-black/[0.04] hover:text-secondary"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('auth.hidePassword') : t('auth.showPassword')}
        >
          {visible ? <FiEyeOff className="size-5" aria-hidden /> : <FiEye className="size-5" aria-hidden />}
        </button>
      </motion.div>
      {error ? (
        <p className="mt-1.5 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-sm text-gray-muted">{hint}</p>
      ) : null}
    </div>
  )
})
