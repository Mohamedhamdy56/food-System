import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LanguageSwitcher } from '../common/LanguageSwitcher.jsx'
import { Container } from '../ui/Container.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-auto border-t border-black/[0.06] bg-surface/90 shadow-[0_-8px_40px_rgba(31,41,55,0.06)] backdrop-blur-md">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-2 text-lg font-bold text-secondary">{t('footer.brand')}</p>
            <p className="max-w-sm text-sm leading-relaxed text-gray-text">
              {t('footer.tagline')}
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-semibold">
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/menu" className="text-secondary hover:text-primary">
                {t('nav.menu')}
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <Link to="/cart" className="text-secondary hover:text-primary">
                {t('nav.cart')}
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }}>
              <a href="#" className="text-gray-text hover:text-primary">
                {t('footer.contact')}
              </a>
            </motion.div>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <LanguageSwitcher />
            <div className="flex gap-4 text-xs font-medium text-gray-muted">
              <a href="#" className="hover:text-primary">
                {t('footer.privacy')}
              </a>
              <a href="#" className="hover:text-primary">
                {t('footer.terms')}
              </a>
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-black/[0.06] pt-8 text-center text-xs text-gray-muted">
          {t('footer.rights', { year: new Date().getFullYear() })}
        </p>
      </Container>
    </footer>
  )
}
