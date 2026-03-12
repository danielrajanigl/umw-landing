import { useEffect } from 'react'
import { trackEvent } from '../lib/analytics'

export function ScrollTracker() {
  useEffect(() => {
    let scroll75Tracked = false

    const handleScroll = () => {
      const scrollPercentage = 
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100

      if (scrollPercentage >= 75 && !scroll75Tracked) {
        trackEvent('scroll_75', {
          page_url: window.location.pathname
        })
        scroll75Tracked = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return null
}

