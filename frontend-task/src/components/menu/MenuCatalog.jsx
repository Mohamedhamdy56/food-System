import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCoffee, FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import {
  Container,
  EmptyState,
  ErrorState,
  PageHeader,
  PageShell,
  SkeletonCard,
} from '../ui'
import { getApiErrorMessage } from '../../utils/apiError.js'
import { useMenu } from '../../hooks/useMenu.js'
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js'
import { flattenMenu, filterCatalog } from '../../utils/menuCatalog.js'
import { cn } from '../../utils/cn.js'
import { ProductCard } from './ProductCard.jsx'

const PAGE_SIZE = 9

export function MenuCatalog() {
  const { t } = useTranslation()
  const { data: menu, isLoading, isError, error, refetch, isFetching } = useMenu()

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebouncedValue(search, 280)
  const [categoryId, setCategoryId] = useState('')
  const [page, setPage] = useState(1)

  const categories = useMemo(() => {
    if (!Array.isArray(menu)) return []
    return menu.map((c) => ({
      id: String(c._id),
      name: c.name,
      arabicName: c.arabicName,
    }))
  }, [menu])

  const allProducts = useMemo(() => flattenMenu(menu ?? []), [menu])

  const filtered = useMemo(
    () =>
      filterCatalog(allProducts, {
        categoryId: categoryId || null,
        search: debouncedSearch,
      }),
    [allProducts, categoryId, debouncedSearch]
  )

  useEffect(() => {
    setPage(1)
  }, [categoryId, debouncedSearch])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))

  useEffect(() => {
    setPage((p) => Math.min(p, totalPages))
  }, [totalPages])

  const safePage = Math.min(page, totalPages)
  const pageSlice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  const layoutKey = `${categoryId}-${debouncedSearch}-${safePage}`

  return (
    <PageShell>
      <Container>
        <PageHeader
          centered
          title={t('menu.title')}
          subtitle={t('menu.subtitle')}
        />

        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block max-w-xl flex-1">
            <span className="sr-only">{t('menu.searchPlaceholder')}</span>
            <FiSearch
              className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-gray-muted"
              aria-hidden
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('menu.searchPlaceholder')}
              className={cn(
                'w-full rounded-full border border-black/[0.08] bg-white/90 py-3.5 ps-12 pe-5 text-secondary shadow-soft',
                'placeholder:text-gray-muted focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25'
              )}
            />
          </label>

          <p className="text-center text-sm font-medium text-gray-muted lg:text-end">
            {t('menu.resultsMeta', {
              showing: pageSlice.length,
              total: filtered.length,
            })}
          </p>
        </div>

        <motion.div
          layout
          className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:justify-start"
        >
          <FilterChip
            active={!categoryId}
            onClick={() => setCategoryId('')}
            label={t('menu.allCategories')}
          />
          {categories.map((c) => (
            <FilterChip
              key={c.id}
              active={categoryId === c.id}
              onClick={() => setCategoryId(c.id)}
              label={
                <span className="flex flex-col items-start gap-0 leading-tight">
                  <span>{c.name}</span>
                  <span className="text-[11px] font-semibold text-current/75" dir="rtl">
                    {c.arabicName}
                  </span>
                </span>
              }
            />
          ))}
        </motion.div>

        {isLoading ? (
          <div aria-busy="true" aria-live="polite">
            <MenuGridSkeleton />
          </div>
        ) : isError ? (
          <ErrorState
            message={getApiErrorMessage(error, t('menu.loadError'))}
            onRetry={() => refetch()}
            retryLabel={isFetching ? '…' : t('menu.retry')}
            isRetrying={isFetching}
          />
        ) : filtered.length === 0 && allProducts.length === 0 ? (
          <EmptyState icon={FiCoffee} title={t('menu.emptyCatalog')} />
        ) : filtered.length === 0 ? (
          <EmptyState icon={FiSearch} title={t('menu.noResults')} />
        ) : (
          <>
            <AnimatePresence mode="popLayout">
              <motion.div
                key={layoutKey}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              >
                {pageSlice.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>

            {totalPages > 1 ? (
              <nav
                className="mt-12 flex flex-wrap items-center justify-center gap-3"
                aria-label={t('ui.paginationNav')}
              >
                <motion.button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 py-2.5 text-sm font-bold text-secondary shadow-soft',
                    'disabled:cursor-not-allowed disabled:opacity-40',
                    'hover:border-primary/30 hover:bg-primary/5'
                  )}
                  whileHover={safePage <= 1 ? {} : { scale: 1.03 }}
                  whileTap={safePage <= 1 ? {} : { scale: 0.97 }}
                >
                  <FiChevronLeft className="size-5 rtl:rotate-180" aria-hidden />
                  {t('menu.pagePrev')}
                </motion.button>

                <span className="min-w-[120px] text-center text-sm font-bold tabular-nums text-secondary">
                  {t('menu.pageStatus', {
                    current: safePage,
                    total: totalPages,
                  })}
                </span>

                <motion.button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-5 py-2.5 text-sm font-bold text-secondary shadow-soft',
                    'disabled:cursor-not-allowed disabled:opacity-40',
                    'hover:border-primary/30 hover:bg-primary/5'
                  )}
                  whileHover={safePage >= totalPages ? {} : { scale: 1.03 }}
                  whileTap={safePage >= totalPages ? {} : { scale: 0.97 }}
                >
                  {t('menu.pageNext')}
                  <FiChevronRight className="size-5 rtl:rotate-180" aria-hidden />
                </motion.button>
              </nav>
            ) : null}
          </>
        )}
      </Container>
    </PageShell>
  )
}

function FilterChip({ active, onClick, label }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      layout
      className={cn(
        'rounded-full border px-4 py-2.5 text-start text-sm font-bold shadow-soft transition-colors',
        active
          ? 'border-primary bg-primary text-white shadow-soft-lg'
          : 'border-black/[0.08] bg-white/90 text-secondary hover:border-primary/35 hover:bg-primary/5'
      )}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
    >
      {label}
    </motion.button>
  )
}

function MenuGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
