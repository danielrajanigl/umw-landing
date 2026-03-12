import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Cookie, X, Settings } from 'lucide-react'
import { Button } from './ui/button'
import { trackEvent } from '../lib/analytics'

type ConsentPreferences = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    necessary: true, // Always true
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    // Check if consent was already given
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowBanner(true)
    } else {
      const savedPreferences = JSON.parse(consent) as ConsentPreferences
      setPreferences(savedPreferences)
      // Initialize tracking based on saved preferences
      if (savedPreferences.analytics || savedPreferences.marketing) {
        initializeTracking(savedPreferences)
      }
    }
  }, [])

  const initializeTracking = (prefs: ConsentPreferences) => {
    // Only initialize if consent given
    if (prefs.analytics || prefs.marketing) {
      // Dynamic import to avoid circular dependencies
      import('../lib/analytics').then(({ initTracking }) => {
        initTracking()
      })
    }
  }

  const handleAcceptAll = () => {
    const allAccepted: ConsentPreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    saveConsent(allAccepted)
    initializeTracking(allAccepted)
    trackEvent('cookie_consent_accepted', { type: 'all' })
  }

  const handleRejectAll = () => {
    const onlyNecessary: ConsentPreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    saveConsent(onlyNecessary)
    trackEvent('cookie_consent_accepted', { type: 'necessary_only' })
  }

  const handleSavePreferences = () => {
    saveConsent(preferences)
    if (preferences.analytics || preferences.marketing) {
      initializeTracking(preferences)
    }
    trackEvent('cookie_consent_accepted', { 
      type: 'custom',
      preferences 
    })
    setShowSettings(false)
    setShowBanner(false)
  }

  const saveConsent = (prefs: ConsentPreferences) => {
    localStorage.setItem('cookie-consent', JSON.stringify(prefs))
    localStorage.setItem('cookie-consent-date', new Date().toISOString())
    setShowBanner(false)
  }

  const handleOpenSettings = () => {
    setShowSettings(true)
  }

  if (!showBanner && !showSettings) return null

  return (
    <AnimatePresence>
      {(showBanner || showSettings) && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[60] glass border-t border-white/10 shadow-2xl"
        >
          <div className="container mx-auto px-6 py-6">
            {!showSettings ? (
              // Cookie Banner
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Cookie className="w-5 h-5 text-[#10b981]" />
                    <h3 className="font-bold text-lg">Cookie-Einstellungen</h3>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Wir verwenden Cookies, um dir die beste Erfahrung zu bieten. 
                    Einige sind notwendig, andere helfen uns, die Website zu verbessern und Marketing zu betreiben.
                    <a 
                      href="#" 
                      className="text-[#10b981] hover:underline ml-1"
                      onClick={(e) => {
                        e.preventDefault()
                        handleOpenSettings()
                      }}
                    >
                      Mehr erfahren
                    </a>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                  <Button
                    variant="outline"
                    onClick={handleRejectAll}
                    className="whitespace-nowrap"
                  >
                    Nur notwendige
                  </Button>
                  <Button
                    onClick={handleAcceptAll}
                    className="whitespace-nowrap"
                  >
                    Alle akzeptieren
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleOpenSettings}
                    className="whitespace-nowrap"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Einstellungen
                  </Button>
                </div>
              </div>
            ) : (
              // Cookie Settings
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-xl">Cookie-Einstellungen</h3>
                  <button
                    onClick={() => {
                      setShowSettings(false)
                      if (!localStorage.getItem('cookie-consent')) {
                        setShowBanner(true)
                      }
                    }}
                    className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-4 mb-6">
                  {/* Necessary Cookies */}
                  <div className="flex items-start justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Notwendige Cookies</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Diese Cookies sind für die Grundfunktionen der Website erforderlich.
                      </p>
                    </div>
                    <div className="ml-4">
                      <input
                        type="checkbox"
                        checked={preferences.necessary}
                        disabled
                        className="w-5 h-5 rounded border-gray-300 text-[#10b981] focus:ring-[#10b981]"
                      />
                    </div>
                  </div>

                  {/* Analytics Cookies */}
                  <div className="flex items-start justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Analytics Cookies</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Helfen uns zu verstehen, wie Besucher die Website nutzen (Google Analytics, etc.).
                      </p>
                    </div>
                    <div className="ml-4">
                      <input
                        type="checkbox"
                        checked={preferences.analytics}
                        onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                        className="w-5 h-5 rounded border-gray-300 text-[#10b981] focus:ring-[#10b981] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Marketing Cookies */}
                  <div className="flex items-start justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">Marketing Cookies</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Werden verwendet, um dir relevante Werbung zu zeigen (Meta Pixel, TikTok Pixel, etc.).
                      </p>
                    </div>
                    <div className="ml-4">
                      <input
                        type="checkbox"
                        checked={preferences.marketing}
                        onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                        className="w-5 h-5 rounded border-gray-300 text-[#10b981] focus:ring-[#10b981] cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowSettings(false)
                      if (!localStorage.getItem('cookie-consent')) {
                        setShowBanner(true)
                      }
                    }}
                    className="flex-1"
                  >
                    Abbrechen
                  </Button>
                  <Button
                    onClick={handleSavePreferences}
                    className="flex-1"
                  >
                    Einstellungen speichern
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

