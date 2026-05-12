import { motion } from 'framer-motion'
import { FiClock, FiTruck, FiShield, FiHeart } from 'react-icons/fi'
import { Container } from '../ui/Container.jsx'
import { useTranslation } from 'react-i18next'
import { FadeIn } from '../../animations/FadeIn.jsx'
import { cn } from '../../utils/cn.js'

const ICONS = [FiClock, FiTruck, FiShield, FiHeart]

export function WhyChooseUs() {
  const { t } = useTranslation()
  const points = t('home.why.points', { returnObjects: true })
  const list = Array.isArray(points) ? points : []

  return (
    <section className="relative scroll-mt-24 overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.12),transparent_65%)]" />
      <Container className="relative">
        <FadeIn className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {t('home.why.title')}
          </h2>
          <p className="mt-4 text-base text-gray-text sm:text-lg">{t('home.why.subtitle')}</p>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {list.map((point, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.08, type: 'spring', stiffness: 380, damping: 30 }}
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  className={cn(
                    'h-full rounded-[var(--radius-card)] border border-black/[0.05] bg-white/90 p-6 shadow-soft',
                    'backdrop-blur-sm transition-shadow duration-300 hover:shadow-soft-lg'
                  )}
                >
                  <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/25 text-primary shadow-inner">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="text-lg font-bold text-secondary">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-text sm:text-base">
                    {point.body}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
