import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiStar } from 'react-icons/fi'
import { Container } from '../ui/Container.jsx'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'
import { HERO_FLOAT_IMAGES } from './constants.js'

const primaryBtn =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-bold text-white shadow-soft-lg transition-shadow duration-300 hover:bg-primary/95 hover:shadow-soft-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fff7ed]'

const outlineBtn =
  'inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-secondary/15 bg-white/80 px-8 text-base font-bold text-secondary shadow-soft backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-white hover:shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 380, damping: 28 },
  },
}

export function HeroSection() {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language?.startsWith('ar')
  const titleWords = t('home.hero.title').split(' ')
  const accentWords = t('home.hero.titleAccent').split(' ')

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(255,122,0,0.18),transparent)]" />
      <div className="pointer-events-none absolute end-[10%] top-24 hidden h-72 w-72 rounded-full bg-accent/25 blur-3xl lg:block" />
      <div className="pointer-events-none absolute bottom-20 start-[-10%] h-64 w-64 rounded-full bg-primary/15 blur-3xl" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,1.05fr)] lg:gap-10 xl:gap-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-center lg:text-start"
          >
            <motion.div variants={itemVariants} className="mb-5 flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-primary shadow-soft backdrop-blur-md sm:text-sm">
                <FiStar className="size-4 fill-accent text-accent" aria-hidden />
                {t('home.hero.badge')}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mb-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-secondary sm:text-5xl lg:text-6xl xl:text-[3.5rem]"
            >
              {isArabic ? (
                <>
                  <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, type: 'spring', stiffness: 400, damping: 28 }}
                  >
                    {t('home.hero.title')}
                  </motion.span>
                  <motion.span
                    className="mt-1 block bg-gradient-to-r from-primary via-[#ff9500] to-accent bg-clip-text text-transparent sm:mt-2"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22, type: 'spring', stiffness: 400, damping: 28 }}
                  >
                    {t('home.hero.titleAccent')}
                  </motion.span>
                </>
              ) : (
                <>
                  <span className="block">
                    {titleWords.map((word, i) => (
                      <motion.span
                        key={`${word}-${i}`}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.12 + i * 0.06,
                          type: 'spring',
                          stiffness: 400,
                          damping: 28,
                        }}
                        className="inline-block pe-[0.3em]"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                  <span className="mt-1 block bg-gradient-to-r from-primary via-[#ff9500] to-accent bg-clip-text text-transparent sm:mt-2">
                    {accentWords.map((word, i) => (
                      <motion.span
                        key={`a-${word}-${i}`}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.28 + i * 0.06,
                          type: 'spring',
                          stiffness: 400,
                          damping: 28,
                        }}
                        className="inline-block pe-[0.3em]"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-gray-text sm:text-lg lg:mx-0"
            >
              {t('home.hero.subtitle')}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/menu" className={cn(primaryBtn)}>
                  {t('home.hero.orderNow')}
                  <FiArrowRight className="size-5 rtl:rotate-180" aria-hidden />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to="/menu" className={cn(outlineBtn)}>
                  {t('home.hero.viewMenu')}
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/menu"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-accent px-7 text-base font-bold text-secondary shadow-soft transition-shadow hover:shadow-soft-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2"
                >
                  {t('home.hero.deals')}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="relative mx-auto aspect-square w-full max-w-[min(100%,420px)] lg:max-w-none lg:translate-x-4">
            <motion.div
              className="absolute inset-[12%] rounded-[2rem] bg-gradient-to-br from-white via-[#fff9f0] to-primary/10 shadow-soft-xl ring-1 ring-white/80"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="relative z-[1] flex h-full items-center justify-center p-6 sm:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="relative aspect-square w-[72%] overflow-hidden rounded-full shadow-soft-xl ring-4 ring-white/90"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={HERO_FLOAT_IMAGES[0]}
                  alt=""
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </motion.div>

              <motion.div
                className="absolute end-0 top-[6%] z-[2] w-[32%] overflow-hidden rounded-2xl shadow-soft-xl ring-2 ring-white"
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <img src={HERO_FLOAT_IMAGES[1]} alt="" className="aspect-square w-full object-cover" />
              </motion.div>

              <motion.div
                className="absolute bottom-[10%] start-0 z-[2] w-[30%] overflow-hidden rounded-2xl shadow-soft-xl ring-2 ring-white"
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              >
                <img src={HERO_FLOAT_IMAGES[2]} alt="" className="aspect-square w-full object-cover" />
              </motion.div>

              <motion.div
                className="absolute -bottom-2 start-1/2 z-[3] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-white/95 px-4 py-2.5 text-sm font-bold text-secondary shadow-soft-lg backdrop-blur-md"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, type: 'spring', stiffness: 320 }}
              >
                <span className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className="size-4 fill-accent text-accent" aria-hidden />
                  ))}
                </span>
                {t('home.hero.ratingShort')}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
