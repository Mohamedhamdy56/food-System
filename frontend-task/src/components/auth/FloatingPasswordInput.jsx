import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi'
import { cn } from '../../utils/cn.js'

export function FloatingPasswordInput({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  name = 'password',
  autoComplete = 'current-password',
  disabled,
}) {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          disabled={disabled}
          placeholder=" "
          value={value}
          onChange={onChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={
            error ? `${id}-error` : hint ? `${id}-hint` : undefined
          }
          className={cn(
            'peer w-full rounded-[24px] border bg-white/95 py-4 pb-3 ps-12 pe-14 pt-[1.35rem] text-base font-medium text-[#1F2937] shadow-inner shadow-black/[0.02]',
            'transition-[border-color,box-shadow] duration-200 placeholder:text-transparent',
            'focus:border-[#FF7A00] focus:outline-none focus:ring-4 focus:ring-[#FF7A00]/18',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
              : 'border-gray-200/90 hover:border-gray-300'
          )}
        />
        <FiLock
          className={cn(
            'pointer-events-none absolute start-4 top-[1.15rem] size-5 transition-colors duration-200',
            'text-gray-400 peer-focus:text-[#FF7A00]',
            value ? 'text-[#FF7A00]/80' : ''
          )}
          aria-hidden
        />
        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute start-12 top-4 origin-[0] text-[15px] font-medium text-gray-500 transition-all duration-200 ease-out',
            'peer-focus:start-12 peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#FF7A00]',
            'peer-[:not(:placeholder-shown)]:start-12 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:-translate-y-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-wider peer-[:not(:placeholder-shown)]:text-[#1F2937]/70'
          )}
        >
          {label}
        </label>
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          className="absolute end-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-black/[0.04] hover:text-[#1F2937] disabled:opacity-40"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? t('auth.hidePassword') : t('auth.showPassword')}
        >
          {visible ? <FiEyeOff className="size-5" aria-hidden /> : <FiEye className="size-5" aria-hidden />}
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 ps-1 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      {!error && hint ? (
        <p id={`${id}-hint`} className="mt-2 ps-1 text-xs font-medium text-gray-500">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
