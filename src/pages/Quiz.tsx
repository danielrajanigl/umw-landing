import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { SEO } from '../components/SEO'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { trackEvent } from '../lib/analytics'
import { HubSpotForm } from '../components/forms/HubSpotForm'

export function Quiz() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [quizStarted, setQuizStarted] = useState(false)
  const [showEmailGate, setShowEmailGate] = useState(false)
  const [email, setEmail] = useState('')
  const hubspotPortalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID
  const hubspotFormId = import.meta.env.VITE_HUBSPOT_FORM_ID

  useEffect(() => {
    if (!quizStarted) {
      trackEvent('quiz_started')
      setQuizStarted(true)
    }
  }, [quizStarted])

  const questions = [
    {
      question: "Wie wichtig ist dir Nachhaltigkeit?",
      options: ["Sehr wichtig", "Wichtig", "Eher unwichtig"]
    },
    {
      question: "Interessierst du dich für Technik?",
      options: ["Ja, total!", "Etwas", "Nicht wirklich"]
    }
  ]

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)
    setCurrentStep(currentStep + 1)
    
    if (currentStep + 1 >= questions.length) {
      trackEvent('quiz_completed', {
        total_questions: questions.length,
        answers: newAnswers
      })
      // Show email gate after quiz completion
      setShowEmailGate(true)
    }
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    trackEvent('quiz_email_submit', { email })
    setShowEmailGate(false)
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-6">
      <SEO
        title="Quiz: Passt Umweltschutztechnik zu dir? | EnviroTech"
        description="Finde in 5 Fragen heraus, ob Umweltschutztechnik das richtige Studium für dich ist. Kostenlos & unverbindlich!"
        url="https://was-ist-uschi.de/quiz"
      />
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Passt Umweltschutztechnik zu dir? 🎯
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Finde es heraus in 5 Fragen!
          </p>
        </motion.div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
          <div className="mb-6">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Frage {currentStep + 1} von {questions.length}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-[#10b981] to-[#06b6d4] h-2 rounded-full transition-all"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {currentStep < questions.length ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">
                {questions[currentStep].question}
              </h2>
              <div className="space-y-4">
                {questions[currentStep].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-[#10b981] hover:bg-[#10b981]/10 transition-all text-left"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : showEmailGate ? (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">📧</div>
                <h2 className="text-2xl font-bold mb-2">Ergebnisse per E-Mail erhalten?</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Gib deine E-Mail ein und wir senden dir deine persönliche Auswertung!
                </p>
              </div>
              {hubspotPortalId && hubspotFormId ? (
                <HubSpotForm 
                  portalId={hubspotPortalId}
                  formId={hubspotFormId}
                  className="hubspot-form-wrapper"
                />
              ) : (
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="deine@email.de"
                    className="text-lg py-4"
                  />
                  <Button type="submit" size="lg" className="w-full">
                    Ergebnisse erhalten
                  </Button>
                </form>
              )}
            </div>
          ) : (
            <div className="text-center space-y-6">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold">Quiz abgeschlossen!</h2>
              <p className="text-gray-600 dark:text-gray-300">
                Deine Antworten wurden gespeichert.
              </p>
              <Button size="lg" onClick={() => setShowEmailGate(true)}>
                Ergebnisse per E-Mail erhalten
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

