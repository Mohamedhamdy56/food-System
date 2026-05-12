import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiArrowLeft,
  FiImage,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiStar,
} from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { PageTransition } from '../animations'
import { Container } from '../components/ui'
import { ProductCard } from '../components/menu/ProductCard.jsx'
import { useProduct } from '../hooks/useProduct.js'
import { useMenu } from '../hooks/useMenu.js'
import { useAddToCart } from '../hooks/useAddToCart.js'
import { flattenMenu, deriveRating } from '../utils/menuCatalog.js'
import { formatPrice } from '../utils/formatPrice.js'
import { getRelatedProducts } from '../utils/relatedProducts.js'
import { isValidMongoId } from '../utils/mongoId.js'
import { cn } from '../utils/cn.js'

export function ProductDetailPage() {
  const { productId } = useParams()
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'

  const idOk = isValidMongoId(productId || '')
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useProduct(idOk ? productId : '', { enabled: idOk })

  const { data: menu } = useMenu()
  const flat = useMemo(() => flattenMenu(menu ?? []), [menu])

  const categoryRef = product?.category
  const categoryId =
    typeof categoryRef === 'object' && categoryRef?._id
      ? String(categoryRef._id)
      : categoryRef
        ? String(categoryRef)
        : ''

  const related = useMemo(() => {
    if (!product?._id) return []
    return getRelatedProducts(flat, product._id, categoryId, 4)
  }, [flat, product?._id, categoryId])

  const [quantity, setQuantity] = useState(1)
  const addToCart = useAddToCart()

  const stock = Number(product?.stock) || 0
  const outOfStock = stock <= 0
  const maxQty = outOfStock ? 0 : stock

  useEffect(() => {
    setQuantity(1)
  }, [productId, product?._id])

  useEffect(() => {
    if (maxQty > 0) {
      setQuantity((q) => Math.min(Math.max(1, q), maxQty))
    }
  }, [maxQty])

  const rating = product ? deriveRating(product._id, product) : { score: 0, reviews: 0 }
  const imageSrc = product?.image?.trim?.() ? product.image.trim() : ''
  const price = Number(product?.price) || 0
  const lineTotal = price * quantity

  const pending =
    addToCart.isPending &&
    String(addToCart.variables?.productId ?? '') === String(product?._id)

  const dec = () => setQuantity((q) => Math.max(1, q - 1))
  const inc = () => setQuantity((q) => Math.min(maxQty, q + 1))

  const handleAdd = () => {
    if (!product || outOfStock || pending) return
    addToCart.mutate({
      productId: String(product._id),
      quantity,
    })
  }

  if (!idOk) {
    return (
      <PageTransition transitionKey="product-invalid">
        <Container className="py-20 text-center">
          <p className="text-lg font-semibold text-secondary">{t('product.invalid')}</p>
          <Link
            to="/menu"
            className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline"
          >
            <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
            {t('product.backToMenu')}
          </Link>
        </Container>
      </PageTransition>
    )
  }

  return (
    <PageTransition transitionKey={`product-${productId}`}>
      <div className="pb-20 pt-6 sm:pb-28 sm:pt-8">
        <Container>
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/menu"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-primary"
            >
              <FiArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
              {t('product.backToMenu')}
            </Link>
          </motion.div>

          {isLoading ? (
            <DetailSkeleton />
          ) : isError ? (
            <div className="rounded-[var(--radius-card)] border border-red-200 bg-red-50/90 p-10 text-center shadow-soft">
              <p className="font-semibold text-red-800">
                {error?.response?.status === 404
                  ? t('product.notFound')
                  : error?.response?.data?.message || error?.message || t('product.loadError')}
              </p>
              <Link
                to="/menu"
                className="mt-6 inline-block font-bold text-primary hover:underline"
              >
                {t('product.backToMenu')}
              </Link>
            </div>
          ) : product ? (
            <>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 xl:gap-16">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-gradient-to-br from-primary/10 to-accent/20 shadow-soft-xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/11] lg:aspect-square lg:max-h-[min(560px,70vh)]">
                    {imageSrc ? (
                      <motion.div
                        className="relative h-full w-full cursor-zoom-in"
                        whileHover="hover"
                        initial="rest"
                      >
                        <motion.img
                          variants={{
                            rest: { scale: 1 },
                            hover: { scale: 1.08 },
                          }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          src={imageSrc}
                          alt={product.name}
                          className="h-full w-full object-cover"
                          decoding="async"
                        />
                      </motion.div>
                    ) : (
                      <div className="flex h-full min-h-[280px] items-center justify-center text-primary/30">
                        <FiImage className="size-24" aria-hidden />
                      </div>
                    )}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 rounded-full bg-accent/25 px-3 py-1.5">
                      <FiStar className="size-4 fill-accent text-accent" aria-hidden />
                      <span className="text-base font-bold tabular-nums text-secondary">
                        {rating.score.toFixed(1)}
                      </span>
                      <span className="text-sm text-gray-muted">
                        ({rating.reviews} {t('menu.reviews')})
                      </span>
                    </div>
                    {typeof categoryRef === 'object' && categoryRef?.name ? (
                      <span className="rounded-full border border-black/[0.08] bg-white/90 px-3 py-1.5 text-xs font-bold text-secondary shadow-soft">
                        <span className="me-1">{categoryRef.name}</span>
                        <span dir="rtl" className="text-gray-muted">
                          · {categoryRef.arabicName}
                        </span>
                      </span>
                    ) : null}
                  </div>

                  <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl lg:text-5xl">
                    {product.name}
                  </h1>
                  <p
                    className="mt-3 text-xl font-semibold leading-snug text-primary/90 sm:text-2xl"
                    dir="rtl"
                  >
                    {product.arabicName}
                  </p>

                  <p className="mt-6 text-base leading-relaxed text-gray-text sm:text-lg">
                    {product.description || t('product.noDescription')}
                  </p>
                  {product.arabicDescription ? (
                    <p
                      className="mt-3 text-base leading-relaxed text-gray-muted"
                      dir="rtl"
                    >
                      {product.arabicDescription}
                    </p>
                  ) : null}

                  <div className="mt-8 flex flex-wrap items-baseline gap-3 border-t border-black/[0.06] pt-8">
                    <span className="text-3xl font-extrabold text-primary sm:text-4xl">
                      {formatPrice(price, locale)}
                    </span>
                    {!outOfStock ? (
                      <span className="text-sm font-medium text-gray-muted">
                        {t('product.inStock', { count: stock })}
                      </span>
                    ) : (
                      <span className="text-sm font-bold text-red-600">{t('menu.outOfStock')}</span>
                    )}
                  </div>

                  <div className="mt-8">
                    <p className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-muted">
                      {t('product.quantity')}
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="inline-flex items-center gap-1 rounded-full border border-black/[0.1] bg-white/95 p-1.5 shadow-soft backdrop-blur-sm">
                        <motion.button
                          type="button"
                          aria-label={t('product.decreaseQty')}
                          disabled={outOfStock || quantity <= 1}
                          onClick={dec}
                          className={cn(
                            'flex size-12 items-center justify-center rounded-full text-secondary transition-colors',
                            'hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35'
                          )}
                          whileTap={{ scale: 0.88 }}
                          whileHover={{ scale: 1.06 }}
                        >
                          <FiMinus className="size-5" aria-hidden />
                        </motion.button>

                        <div className="relative min-w-[3rem] overflow-hidden text-center">
                          <AnimatePresence mode="popLayout" initial={false}>
                            <motion.span
                              key={quantity}
                              initial={{ y: 18, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -18, opacity: 0 }}
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="block text-2xl font-extrabold tabular-nums text-secondary"
                            >
                              {quantity}
                            </motion.span>
                          </AnimatePresence>
                        </div>

                        <motion.button
                          type="button"
                          aria-label={t('product.increaseQty')}
                          disabled={outOfStock || quantity >= maxQty}
                          onClick={inc}
                          className={cn(
                            'flex size-12 items-center justify-center rounded-full text-secondary transition-colors',
                            'hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-35'
                          )}
                          whileTap={{ scale: 0.88 }}
                          whileHover={{ scale: 1.06 }}
                        >
                          <FiPlus className="size-5" aria-hidden />
                        </motion.button>
                      </div>

                      <motion.div
                        layout
                        className="text-lg font-bold text-secondary"
                        key={lineTotal}
                        initial={{ opacity: 0.6, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      >
                        {t('product.subtotal')}{' '}
                        <span className="text-primary">{formatPrice(lineTotal, locale)}</span>
                      </motion.div>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    disabled={outOfStock || pending}
                    onClick={handleAdd}
                    className={cn(
                      'mt-10 inline-flex min-h-[56px] w-full max-w-md items-center justify-center gap-3 rounded-full text-lg font-bold shadow-soft-lg transition-shadow sm:w-auto sm:min-w-[280px] sm:px-12',
                      outOfStock
                        ? 'cursor-not-allowed bg-gray-200 text-gray-muted'
                        : 'bg-primary text-white hover:bg-primary/95 hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2'
                    )}
                    whileHover={outOfStock ? {} : { scale: 1.02 }}
                    whileTap={outOfStock ? {} : { scale: 0.97 }}
                  >
                    {pending ? (
                      <span className="size-6 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    ) : (
                      <FiShoppingCart className="size-6" aria-hidden />
                    )}
                    {outOfStock ? t('menu.outOfStock') : t('product.addToCart', { count: quantity })}
                  </motion.button>
                </motion.div>
              </div>

              {related.length > 0 ? (
                <section className="mt-20 border-t border-black/[0.06] pt-16 sm:mt-24 sm:pt-20">
                  <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl"
                  >
                    {t('product.relatedTitle')}
                  </motion.h2>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {related.map((p, i) => (
                      <ProductCard key={p._id} product={p} index={i} />
                    ))}
                  </div>
                </section>
              ) : null}
            </>
          ) : null}
        </Container>
      </div>
    </PageTransition>
  )
}

function DetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="aspect-square animate-pulse rounded-[1.75rem] bg-gradient-to-br from-gray-200 to-gray-100" />
      <div className="space-y-4 pt-4">
        <div className="h-6 w-1/3 animate-pulse rounded-full bg-gray-200" />
        <div className="h-12 w-4/5 animate-pulse rounded-full bg-gray-200" />
        <div className="h-8 w-3/5 animate-pulse rounded-full bg-gray-100" />
        <div className="h-24 w-full animate-pulse rounded-2xl bg-gray-100" />
        <div className="h-14 w-48 animate-pulse rounded-full bg-gray-200" />
      </div>
    </div>
  )
}
