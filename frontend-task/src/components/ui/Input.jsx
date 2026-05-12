import { forwardRef } from 'react'
import { cn } from '../../utils/cn.js'

const fieldBase =
  'w-full rounded-[var(--radius-input)] border bg-surface px-4 py-3 text-gray-dark placeholder:text-gray-muted transition-[box-shadow,border-color] duration-200 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/25'

export const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    id,
    className,
    containerClassName,
    ...props
  },
  ref
) {
  const inputId = id || props.name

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
      <input
        ref={ref}
        id={inputId}
        className={cn(
          fieldBase,
          error
            ? 'border-red-400 focus-visible:border-red-500 focus-visible:ring-red-400/30'
            : 'border-gray-200',
          className
        )}
        {...props}
      />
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
