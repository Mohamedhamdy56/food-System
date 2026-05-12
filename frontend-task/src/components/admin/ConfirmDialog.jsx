import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button.jsx'
import { cn } from '../../utils/cn.js'

/**
 * Small modal for destructive confirmations (e.g. delete). Replaces `window.confirm`.
 */
export function ConfirmDialog({
  open,
  title,
  message,
  onClose,
  onConfirm,
  isConfirming = false,
  confirmLabel,
  cancelLabel,
}) {
  const { t } = useTranslation()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape' && !isConfirming) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, isConfirming, onClose])

  const portalTarget =
    typeof document !== 'undefined' ? document.body : null

  if (!portalTarget) return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={t('admin.close')}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={isConfirming ? undefined : onClose}
          />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            aria-describedby="confirm-dialog-desc"
            className={cn(
              'relative w-[min(100%,400px)] rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5'
            )}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="confirm-dialog-title"
                className="text-lg font-extrabold text-zinc-900"
              >
                {title}
              </h2>
              <button
                type="button"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 disabled:opacity-50"
                onClick={onClose}
                disabled={isConfirming}
              >
                <FiX className="size-5" />
              </button>
            </div>
            <p
              id="confirm-dialog-desc"
              className="mt-3 text-sm leading-relaxed text-zinc-600"
            >
              {message}
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isConfirming}
              >
                {cancelLabel ?? t('admin.cancel')}
              </Button>
              <Button
                type="button"
                disabled={isConfirming}
                onClick={onConfirm}
                className="!bg-red-600 !text-white shadow-sm hover:!bg-red-700 focus-visible:!ring-red-500/40"
              >
                {isConfirming ? '…' : (confirmLabel ?? t('admin.delete'))}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    portalTarget
  )
}
