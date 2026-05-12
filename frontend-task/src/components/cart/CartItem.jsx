import { motion } from 'framer-motion'
import { FiImage, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../../utils/formatPrice.js'
import { cn } from '../../utils/cn.js'

export function CartItem({
  row,
  locale,
  onDecrease,
  onIncrease,
  onRemove,
  pendingQty,
  pendingRemove,
}) {
  const { t } = useTranslation()
  const pid = row.productId
  const detailHref = row.missing ? '/menu' : `/menu/${pid}`
  const out = row.stock <= 0
  const overStock = row.stock > 0 && row.quantity > row.stock

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24, height: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className="overflow-hidden border-b border-black/[0.06] last:border-0"
    >
      {/* Mobile card */}
      <div className="flex gap-4 py-5 md:hidden">
        <Link
          to={detailHref}
          className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-primary/15 to-accent/20"
        >
          {row.image?.trim() ? (
            <img
              src={row.image.trim()}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="flex size-full items-center justify-center text-primary/35">
              <FiImage className="size-10" aria-hidden />
            </span>
          )}
        </Link>
        <div className="min-w-0 flex-1">
          <Link to={detailHref} className="font-bold text-secondary hover:text-primary">
            {row.missing ? t('cart.unavailableProduct') : row.name}
          </Link>
          {!row.missing ? (
            <p className="mt-0.5 text-sm font-medium text-gray-muted" dir="rtl">
              {row.arabicName}
            </p>
          ) : null}
          <p className="mt-2 text-sm font-semibold text-primary">
            {formatPrice(row.unitPrice, locale)} × {row.quantity}
          </p>
          {overStock ? (
            <p className="mt-1 text-xs font-semibold text-amber-700">
              {t('cart.stockWarning', { stock: row.stock })}
            </p>
          ) : null}
          {out && !row.missing ? (
            <p className="mt-1 text-xs font-bold text-red-600">{t('menu.outOfStock')}</p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <QtyCluster
              quantity={row.quantity}
              disabledDec={row.quantity <= 1 || !!pendingQty}
              disabledInc={
                !!pendingQty ||
                row.missing ||
                row.stock <= 0 ||
                (row.stock > 0 && row.quantity >= row.stock)
              }
              onDec={() => onDecrease(pid)}
              onInc={() => onIncrease(pid)}
              pending={pendingQty}
            />
            <motion.button
              type="button"
              onClick={() => onRemove(pid)}
              disabled={pendingRemove}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700"
              whileTap={{ scale: 0.94 }}
            >
              <FiTrash2 className="size-3.5" aria-hidden />
              {t('cart.remove')}
            </motion.button>
          </div>
        </div>
        <div className="shrink-0 text-end">
          <motion.p
            key={row.lineTotal}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-lg font-extrabold text-secondary tabular-nums"
          >
            {formatPrice(row.lineTotal, locale)}
          </motion.p>
        </div>
      </div>

      {/* Desktop row */}
      <div className="hidden grid-cols-[minmax(0,2fr)_1fr_1fr_auto] gap-4 py-4 md:grid md:items-center">
        <div className="flex items-center gap-4">
          <Link
            to={detailHref}
            className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-primary/15 to-accent/20"
          >
            {row.image?.trim() ? (
              <img
                src={row.image.trim()}
                alt=""
                className="size-full object-cover"
                loading="lazy"
              />
            ) : (
              <span className="flex size-full items-center justify-center text-primary/35">
                <FiImage className="size-8" aria-hidden />
              </span>
            )}
          </Link>
          <div className="min-w-0">
            <Link
              to={detailHref}
              className="font-bold text-secondary hover:text-primary"
            >
              {row.missing ? t('cart.unavailableProduct') : row.name}
            </Link>
            {!row.missing ? (
              <p className="mt-0.5 text-sm text-gray-muted" dir="rtl">
                {row.arabicName}
              </p>
            ) : null}
            {overStock ? (
              <p className="mt-1 text-xs font-semibold text-amber-700">
                {t('cart.stockWarning', { stock: row.stock })}
              </p>
            ) : null}
          </div>
        </div>

        <p className="font-semibold tabular-nums text-secondary">
          {formatPrice(row.unitPrice, locale)}
        </p>

        <QtyCluster
          quantity={row.quantity}
          disabledDec={row.quantity <= 1 || !!pendingQty}
          disabledInc={
            !!pendingQty ||
            row.missing ||
            row.stock <= 0 ||
            (row.stock > 0 && row.quantity >= row.stock)
          }
          onDec={() => onDecrease(pid)}
          onInc={() => onIncrease(pid)}
          pending={pendingQty}
        />

        <div className="flex items-center justify-end gap-4">
          <motion.span
            key={row.lineTotal}
            initial={{ opacity: 0.65 }}
            animate={{ opacity: 1 }}
            className="min-w-[5rem] text-end text-lg font-extrabold tabular-nums text-secondary"
          >
            {formatPrice(row.lineTotal, locale)}
          </motion.span>
          <motion.button
            type="button"
            onClick={() => onRemove(pid)}
            disabled={pendingRemove}
            className="rounded-full border border-red-200 bg-red-50 p-2.5 text-red-700 transition-colors hover:bg-red-100"
            aria-label={t('cart.remove')}
            whileTap={{ scale: 0.9 }}
          >
            {pendingRemove ? (
              <span className="block size-5 animate-spin rounded-full border-2 border-red-300 border-t-red-700" />
            ) : (
              <FiTrash2 className="size-5" aria-hidden />
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

function QtyCluster({
  quantity,
  disabledDec,
  disabledInc,
  onDec,
  onInc,
  pending,
}) {
  const { t } = useTranslation()

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] bg-white p-1 shadow-soft">
      <motion.button
        type="button"
        aria-label={t('product.decreaseQty')}
        disabled={disabledDec}
        onClick={onDec}
        className={cn(
          'flex size-10 items-center justify-center rounded-full text-secondary transition-colors',
          'hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35'
        )}
        whileTap={{ scale: 0.88 }}
      >
        <FiMinus className="size-4" aria-hidden />
      </motion.button>

      <motion.span
        key={quantity}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="min-w-[2rem] text-center text-base font-extrabold tabular-nums text-secondary"
      >
        {pending ? '…' : quantity}
      </motion.span>

      <motion.button
        type="button"
        aria-label={t('product.increaseQty')}
        disabled={disabledInc}
        onClick={onInc}
        className={cn(
          'flex size-10 items-center justify-center rounded-full text-secondary transition-colors',
          'hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35'
        )}
        whileTap={{ scale: 0.88 }}
      >
        <FiPlus className="size-4" aria-hidden />
      </motion.button>
    </div>
  )
}
