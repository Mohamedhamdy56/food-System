import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar.jsx'
import { Footer } from '../components/layout/Footer.jsx'
import { SkipLink } from '../components/common/SkipLink.jsx'

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
