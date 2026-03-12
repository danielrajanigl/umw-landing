import { useState } from 'react'
import { motion } from 'motion/react'
import { SEO } from '../components/SEO'
import { Download, Mail } from 'lucide-react'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { trackEvent } from '../lib/analytics'
import { HubSpotForm } from '../components/forms/HubSpotForm'

export function Guide() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const hubspotPortalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID
  const hubspotFormId = import.meta.env.VITE_HUBSPOT_FORM_ID

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Track guide download
    trackEvent('guide_download', {
      email: email,
      source: 'guide_page'
    })
    
    // If HubSpot is configured, it will handle submission
    // Otherwise, use fallback
    if (!hubspotPortalId || !hubspotFormId) {
      console.log('Email submitted:', email)
      // TODO: Send to backend API or email service
    }
    
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6">
      <SEO
        title="Kostenloser Studienführer Download | EnviroTech"
        description="Lade dir kostenlos unseren Studienführer herunter. Alles über Umweltschutztechnik: Studieninhalte, Karriere, Bewerbung."
        url="https://was-ist-uschi.de/guide"
      />
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Kostenloser <span className="gradient-text">Studienführer</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Alles was du über Umweltschutztechnik wissen musst
          </p>
        </motion.div>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Was du im Guide findest:</h2>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="text-[#10b981]">✓</span>
                  Studieninhalte & Module
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#10b981]">✓</span>
                  Karrieremöglichkeiten & Gehälter
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#10b981]">✓</span>
                  Bewerbungsprozess Schritt-für-Schritt
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#10b981]">✓</span>
                  Erfahrungen von Studierenden
                </li>
              </ul>
            </div>

            {hubspotPortalId && hubspotFormId ? (
              <HubSpotForm 
                portalId={hubspotPortalId}
                formId={hubspotFormId}
                className="hubspot-form-wrapper"
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Deine E-Mail-Adresse
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="deine@email.de"
                    className="text-lg py-4"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Wir senden dir den Guide kostenlos per E-Mail zu.
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Download className="w-5 h-5 mr-2" />
                  Studienführer kostenlos herunterladen
                </Button>
              </form>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 rounded-3xl p-12 text-center border border-[#10b981]/20"
          >
            <Mail className="w-16 h-16 text-[#10b981] mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Check dein E-Mail! 📧</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Wir haben dir den Studienführer an <strong>{email}</strong> gesendet.
            </p>
          </motion.div>
        )}
      </div>
    </main>
  )
}

