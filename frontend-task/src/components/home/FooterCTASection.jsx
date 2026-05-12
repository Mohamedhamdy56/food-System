import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Container } from '../ui/Container.jsx'
import { useTranslation } from 'react-i18next'

export function FooterCTASection() {
  const { t } = useTranslation()

  return (
    <section className="relative pb-20 pt-4 sm:pb-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-primary via-[#ff8c1a] to-[#e86800] p-8 shadow-soft-xl sm:p-12 lg:p-14"
        >
          <div className="pointer-events-none absolute -end-10 -top-10 size-56 rounded-full bg-white/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 start-1/4 size-72 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {t('home.footerCta.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
              {t('home.footerCta.subtitle')}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/menu"
                  className="inline-flex min-h-[52px] min-w-[200px] items-center justify-center gap-2 rounded-full bg-white px-8 text-base font-bold text-primary shadow-soft-lg transition-shadow hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  {t('home.footerCta.primary')}
                  <FiArrowRight className="size-5 rtl:rotate-180" aria-hidden />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/cart"
                  className="inline-flex min-h-[52px] min-w-[200px] items-center justify-center rounded-full border-2 border-white/90 bg-transparent px-8 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  {t('home.footerCta.secondary')}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
