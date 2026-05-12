import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { Container } from '../ui/Container.jsx'
import { useTranslation } from 'react-i18next'
import { FadeIn } from '../../animations/FadeIn.jsx'

export function TestimonialsSection() {
  const { t } = useTranslation()
  const items = t('home.testimonials.items', { returnObjects: true })
  const list = Array.isArray(items) ? items : []

  return (
    <section className="scroll-mt-24 bg-gradient-to-b from-white/80 via-[#fff9f0] to-transparent py-16 sm:py-20 lg:py-28">
      <Container>
        <FadeIn className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
            {t('home.testimonials.title')}
          </h2>
          <p className="mt-4 text-base text-gray-text sm:text-lg">
            {t('home.testimonials.subtitle')}
          </p>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {list.map((item, index) => (
            <motion.figure
              key={item.author}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                type: 'spring',
                stiffness: 380,
                damping: 32,
              }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-[var(--radius-card)] border border-black/[0.06] bg-surface p-6 shadow-soft transition-shadow duration-300 hover:shadow-soft-xl sm:p-8"
            >
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} className="size-4 fill-accent text-accent" aria-hidden />
                ))}
              </div>
              <blockquote className="flex-1 text-base leading-relaxed text-secondary">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-black/[0.06] pt-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[#ff9500] text-sm font-bold text-white shadow-soft">
                  {item.author.charAt(0)}
                </span>
                <div>
                  <cite className="not-italic text-base font-bold text-secondary">{item.author}</cite>
                  <p className="text-sm text-gray-text">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
