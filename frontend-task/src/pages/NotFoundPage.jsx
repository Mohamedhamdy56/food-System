import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Button, Container } from '../components/ui'

export function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="mb-2 text-6xl font-bold text-primary">404</p>
      <h1 className="mb-6 text-2xl font-bold text-secondary">{t('notFound.title')}</h1>
      <Button variant="primary" type="button" onClick={() => navigate('/')}>
        {t('notFound.back')}
      </Button>
    </Container>
  )
}
