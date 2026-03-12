import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initTracking, trackPageView, hasConsent } from '../lib/analytics'

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    // Only initialize tracking if consent was given
    if (hasConsent()) {
      initTracking()
    }
  }, [])

  useEffect(() => {
    // Track page view on route change (only if consent given)
    if (hasConsent()) {
      const pageName = location.pathname === '/' ? 'home' : location.pathname.slice(1)
      trackPageView(pageName)
    }
  }, [location.pathname])

  return <>{children}</>
}

