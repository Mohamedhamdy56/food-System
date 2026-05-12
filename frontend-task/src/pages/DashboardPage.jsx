import { useTranslation } from 'react-i18next'
import { PageTransition } from '../animations'
import { Container, PageHeader, PageShell, Surface } from '../components/ui'
import { useAuth } from '../hooks/useAuth.js'

export function DashboardPage() {
  const { t } = useTranslation()
  const { user } = useAuth()

  return (
    <PageTransition transitionKey="dashboard">
      <PageShell>
        <Container className="max-w-3xl">
          <PageHeader title={t('dashboard.title')} />
          <Surface variant="muted" className="mt-2">
            <p className="leading-relaxed text-gray-text">{t('dashboard.body')}</p>
            {user?.email ? (
              <p className="mt-6 border-t border-black/[0.06] pt-6 text-sm font-semibold text-secondary">
                {user.email}
              </p>
            ) : null}
          </Surface>
        </Container>
      </PageShell>
    </PageTransition>
  )
}
