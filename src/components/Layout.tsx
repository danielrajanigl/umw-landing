import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollTracker } from './ScrollTracker'
import { StickyCTA } from './StickyCTA'
import { CookieBanner } from './CookieBanner'

export function Layout() {
  const location = useLocation()
  
  // Don't show sticky CTA on certain pages
  const hideStickyCTA = ['/quiz', '/guide'].includes(location.pathname)

  return (
    <div className="min-h-screen">
      <ScrollTracker />
      <Header />
      <Outlet />
      <Footer />
      <CookieBanner />
      {!hideStickyCTA && (
        <StickyCTA
          text="Bereit für dein Studium?"
          ctaText="Jetzt bewerben 🚀"
          href="https://example.com/bewerbung"
          source={`sticky_cta_${location.pathname.slice(1) || 'home'}`}
        />
      )}
    </div>
  )
}

