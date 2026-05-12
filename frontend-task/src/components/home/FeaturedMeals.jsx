import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { Container } from '../ui/Container.jsx'
import { FadeIn } from '../../animations/FadeIn.jsx'
import { FoodCard } from './FoodCard.jsx'
import { FEATURED_IMAGES } from './constants.js'
import { useFeaturedProducts } from '../../hooks/useFeaturedProducts.js'
import { formatPrice } from '../../utils/formatPrice.js'
import { Button } from '../ui/Button.jsx'

const DESC_MAX = 140

function truncateText(text, max) {
  const s = String(text ?? '').trim()
  if (s.length <= max) return s
  return `${s.slice(0, max - 1)}…`
}

export function FeaturedMeals() {
  const { t, i18n } = useTranslation()
  const locale = i18n.language || 'en'
  const isAr = locale.startsWith('ar')

  const { data: products, isLoading, isError, refetch, isFetching } = useFeaturedProducts({
    limit: 4,
  })

  const list = Array.isArray(products) ? products : []

  return (
    <section className="relative scroll-mt-24 bg-gradient-to-b from-transparent via-white/60 to-transparent py-16 sm:py-20 lg:py-28">
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/12 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            {t('home.featured.badge')}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {t('home.featured.title')}
          </h2>
          <p className="mt-4 text-base text-gray-text sm:text-lg">{t('home.featured.subtitle')}</p>
        </FadeIn>

        {isError ? (
          <div className="mx-auto max-w-lg rounded-[var(--radius-card)] border border-red-200 bg-red-50/90 px-6 py-8 text-center shadow-soft">
            <p className="text-sm font-semibold text-red-800">{t('home.featured.loadError')}</p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              {isFetching ? '…' : t('home.featured.retry')}
            </Button>
          </div>
        ) : isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8" aria-busy="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-[var(--radius-card)] border border-black/[0.06] bg-surface shadow-soft"
              >
                <div className="aspect-[4/3] animate-pulse bg-gradient-to-br from-primary/10 to-accent/15" />
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="h-6 w-3/4 animate-pulse rounded-md bg-zinc-200" />
                  <div className="h-4 w-full animate-pulse rounded-md bg-zinc-100" />
                  <div className="h-4 w-5/6 animate-pulse rounded-md bg-zinc-100" />
                </div>
              </div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <p className="text-center text-base font-medium text-gray-text">{t('home.featured.empty')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {list.map((product, index) => {
              const id = product?._id != null ? String(product._id) : ''
              const name = isAr ? product.arabicName || product.name : product.name
              const rawDesc = isAr
                ? product.arabicDescription || product.description
                : product.description
              const description = truncateText(rawDesc, DESC_MAX)
              const price = formatPrice(product.price, locale)
              const img =
                product.image && String(product.image).trim()
                  ? String(product.image).trim()
                  : FEATURED_IMAGES[index % FEATURED_IMAGES.length]

              return (
                <Link
                  key={id || index}
                  to={id ? `/menu/${id}` : '/menu'}
                  className="block rounded-[var(--radius-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
                >
                  <FoodCard
                    name={name}
                    description={description}
                    price={price}
                    image={img}
                    index={index}
                  />
                </Link>
              )
            })}
          </div>
        )}

        <FadeIn delay={0.15} className="mt-12 flex justify-center">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white shadow-soft-lg transition-shadow hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 focus-visible:ring-offset-2"
            >
              {t('home.featured.cta')}
              <FiArrowRight className="size-5 rtl:rotate-180" aria-hidden />
            </Link>
          </motion.div>
        </FadeIn>
      </Container>
    </section>
  )
}
