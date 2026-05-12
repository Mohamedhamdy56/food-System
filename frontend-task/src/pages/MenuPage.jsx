import { PageTransition } from '../animations'
import { MenuCatalog } from '../components/menu'

export function MenuPage() {
  return (
    <PageTransition transitionKey="menu">
      <MenuCatalog />
    </PageTransition>
  )
}
