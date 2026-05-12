import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'

export function AdminPagination({
  page,
  pages,
  total,
  limit,
  onPageChange,
  disabled,
}) {
  const { t } = useTranslation()
  const hasPrev = page > 1
  const hasNext = pages > 0 && page < pages

  const from = total === 0 ? 0 : (page - 1) * limit + 1
  const to = Math.min(page * limit, total)

  return (
    <div className="flex flex-col items-stretch justify-between gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center">
      <p className="text-sm text-zinc-500">
        {t('admin.pagination.showing', { from, to, total })}
      </p>
      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          disabled={disabled || !hasPrev}
          onClick={() => onPageChange(page - 1)}
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-colors',
            (!hasPrev || disabled) && 'pointer-events-none opacity-40'
          )}
          whileTap={{ scale: 0.96 }}
          aria-label={t('menu.pagePrev')}
        >
          <FiChevronLeft className="size-5 rtl:rotate-180" />
        </motion.button>
        <span className="min-w-[88px] text-center text-sm font-semibold tabular-nums text-zinc-800">
          {t('admin.pagination.pageStatus', { page, pages: pages || 1 })}
        </span>
        <motion.button
          type="button"
          disabled={disabled || !hasNext}
          onClick={() => onPageChange(page + 1)}
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-colors',
            (!hasNext || disabled) && 'pointer-events-none opacity-40'
          )}
          whileTap={{ scale: 0.96 }}
          aria-label={t('menu.pageNext')}
        >
          <FiChevronRight className="size-5 rtl:rotate-180" />
        </motion.button>
      </div>
    </div>
  )
}
