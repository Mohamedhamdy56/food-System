import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  GiFullPizza,
  GiHamburger,
  GiFruitBowl,
  GiCupcake,
} from 'react-icons/gi'
import { Container } from '../ui/Container.jsx'
import { useTranslation } from 'react-i18next'
import { FadeIn } from '../../animations/FadeIn.jsx'
import { cn } from '../../utils/cn.js'

const ICONS = [GiFullPizza, GiHamburger, GiFruitBowl, GiCupcake]

export function CategoriesSection() {
  const { t } = useTranslation()
  const items = t('home.categories.items', { returnObjects: true })
  const list = Array.isArray(items) ? items : []

  return (
    <section
      id="categories"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <FadeIn className="mx-auto mb-10 max-w-2xl text-center lg:mb-14">
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {t('home.categories.title')}
          </h2>
          <p className="mt-4 text-base text-gray-text sm:text-lg">
            {t('home.categories.subtitle')}
          </p>
        </FadeIn>

        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {list.map((item, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, type: 'spring', stiffness: 380, damping: 30 }}
                className="min-w-[240px] shrink-0 snap-center sm:min-w-0"
              >
                <Link to="/menu" className="block h-full">
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                    className={cn(
                      'flex h-full flex-col rounded-[var(--radius-card)] border border-black/[0.06]',
                      'bg-gradient-to-br from-white to-[#fff4e6] p-6 shadow-soft transition-shadow duration-300 hover:shadow-soft-xl'
                    )}
                  >
                    <span className="mb-4 inline-flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-primary shadow-inner">
                      <Icon className="size-8" aria-hidden />
                    </span>
                    <h3 className="text-lg font-bold text-secondary">{item.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-text">
                      {item.desc}
                    </p>
                    <span className="mt-4 text-sm font-bold text-primary">
                      {t('home.categories.explore')}
                    </span>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
