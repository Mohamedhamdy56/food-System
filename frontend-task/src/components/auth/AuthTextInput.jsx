import { forwardRef, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

const fieldBase =
  'w-full rounded-[var(--radius-input)] border bg-surface px-4 py-3 text-gray-dark placeholder:text-gray-muted transition-[box-shadow,border-color,transform] duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25'

/** Regular text/email input with spring scale on focus (animated field). */
export const AuthTextInput = forwardRef(function AuthTextInput(
  { label, error, hint, id, className, containerClassName, onFocus, onBlur, ...props },
  ref
) {
  const autoId = useId()
  const inputId = id || props.name || `txt-${autoId}`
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
        animate={{ scale: focused ? 1.01 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <input
          ref={ref}
          id={inputId}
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
