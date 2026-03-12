import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ArrowRight } from 'lucide-react'
import { Button } from './ui/button'
import { ExternalLink } from './ExternalLink'
import { trackEvent } from '../lib/analytics'

interface StickyCTAProps {
  text?: string
  ctaText?: string
  href?: string
  source?: string
  showAfterScroll?: number
}

export function StickyCTA({
  text = 'Bereit für dein Studium?',
  ctaText = 'Jetzt bewerben 🚀',
  href = 'https://example.com/bewerbung',
  source = 'sticky_cta',
  showAfterScroll = 300
}: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > showAfterScroll && !isDismissed) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [showAfterScroll, isDismissed])

  const handleDismiss = () => {
    setIsDismissed(true)
    setIsVisible(false)
    trackEvent('sticky_cta_dismissed', { source })
  }

  const handleCTAClick = () => {
    trackEvent('sticky_cta_click', { source, location: 'bottom_bar' })
  }

  if (isDismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 shadow-2xl"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {text}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ExternalLink
                  href={href}
                  source={source}
                  onClick={handleCTAClick}
                  className="inline-block"
                >
                  <Button size="lg" className="whitespace-nowrap">
                    {ctaText}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </ExternalLink>
                <button
                  onClick={handleDismiss}
                  className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                  aria-label="Schließen"
                >
                  <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}





