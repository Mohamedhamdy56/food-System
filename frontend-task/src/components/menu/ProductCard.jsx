import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiImage, FiShoppingCart, FiStar, FiCheck } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'
import { formatPrice } from '../../utils/formatPrice.js'
import { deriveRating } from '../../utils/menuCatalog.js'
import { useAddToCart } from '../../hooks/useAddToCart.js'

export function ProductCard({ product, index = 0 }) {
  const { t, i18n } = useTranslation()
  const addToCart = useAddToCart()
  const [justAdded, setJustAdded] = useState(false)

  const rating = deriveRating(product._id, product)
  const imageSrc = product.image?.trim?.() ? product.image.trim() : ''
  const outOfStock = !product.stock || product.stock <= 0
  const pid = String(product._id)
  const pending =
    addToCart.isPending &&
    String(addToCart.variables?.productId ?? '') === pid

  const locale = i18n.language || 'en'
  const priceLabel = formatPrice(product.price, locale)

  const handleAdd = () => {
    if (outOfStock) return
    addToCart.mutate(
      { productId: pid, quantity: 1 },
      {
        onSuccess: () => {
          setJustAdded(true)
          window.setTimeout(() => setJustAdded(false), 1400)
        },
      }
    )
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 32,
        delay: Math.min(index * 0.04, 0.24),
      }}
      whileHover={{ y: -8 }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-black/[0.06]',
        'bg-surface shadow-soft transition-shadow duration-300 hover:shadow-soft-xl'
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/15 to-accent/25">
        <Link
          to={`/menu/${pid}`}
          className="absolute inset-0 z-0 block focus-visible:z-[5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
          aria-label={product.name}
        >
          {imageSrc ? (
            <motion.img
              src={imageSrc}
              alt={product.name}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-primary/35">
              <FiImage className="size-14" aria-hidden />
            </div>
          )}
        </Link>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-secondary/70 via-secondary/10 to-transparent opacity-90" />

        <span className="pointer-events-none absolute bottom-3 start-3 z-[2] rounded-full bg-white/95 px-3 py-1.5 text-sm font-bold text-primary shadow-soft backdrop-blur-sm">
          {priceLabel}
        </span>

        {product.stock > 0 && product.stock <= 5 ? (
          <span className="pointer-events-none absolute top-3 end-3 z-[2] rounded-full bg-amber-500/95 px-2.5 py-1 text-xs font-bold text-white shadow-soft">
            {t('menu.lowStock', { count: product.stock })}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-accent/25 px-2.5 py-1">
            <FiStar className="size-3.5 shrink-0 fill-accent text-accent" aria-hidden />
            <span className="text-sm font-bold tabular-nums text-secondary">
              {rating.score.toFixed(1)}
            </span>
          </div>
          <span className="text-xs font-medium text-gray-muted">
            ({rating.reviews} {t('menu.reviews')})
          </span>
        </div>

        <Link to={`/menu/${pid}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 rounded-sm">
          <h3 className="text-lg font-bold leading-snug text-secondary transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm font-medium leading-relaxed text-gray-muted" dir="rtl">
          {product.arabicName}
        </p>

        <div className="mt-auto pt-5">
          <motion.button
            type="button"
            disabled={outOfStock || pending}
            onClick={handleAdd}
            className={cn(
              'relative flex w-full min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full font-bold shadow-soft transition-shadow',
              outOfStock
                ? 'cursor-not-allowed bg-gray-200 text-gray-muted'
                : 'bg-primary text-white hover:bg-primary/95 hover:shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2'
            )}
            whileHover={outOfStock ? {} : { scale: 1.02 }}
            whileTap={outOfStock ? {} : { scale: 0.96 }}
          >
            <AnimatePresence mode="wait">
              {justAdded ? (
                <motion.span
                  key="ok"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2"
                >
                  <FiCheck className="size-5" aria-hidden />
                  {t('menu.added')}
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  {pending ? (
                    <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <FiShoppingCart className="size-5" aria-hidden />
                  )}
                  {outOfStock ? t('menu.outOfStock') : t('menu.addToCart')}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
