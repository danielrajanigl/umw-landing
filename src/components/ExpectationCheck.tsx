import { useState } from 'react'
import { motion } from 'motion/react'
import { CheckCircle, XCircle, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from './ui/button'
import { trackEvent } from '../lib/analytics'

const statements = [
  {
    text: 'Um Umweltprobleme zu verstehen und zu lösen, muss man über viel Wissen aus teils sehr unterschiedlichen Fächern verfügen.',
    correct: true,
  },
  {
    text: 'Umweltschutztechnik ist hauptsächlich Theorie ohne praktische Anwendung.',
    correct: false,
  },
  {
    text: 'Mathematik und Naturwissenschaften sind wichtige Grundlagen für Umweltschutztechnik.',
    correct: true,
  },
  {
    text: 'Man kann Umweltschutztechnik studieren, ohne Interesse an Technik zu haben.',
    correct: false,
  },
  {
    text: 'Das Studium erfordert interdisziplinäres Denken und Zusammenarbeit.',
    correct: true,
  },
  {
    text: 'Nach dem Bachelor gibt es keine Möglichkeit, weiterzustudieren.',
    correct: false,
  },
]

export function ExpectationCheck() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [quizStarted, setQuizStarted] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const handleStart = () => {
    setQuizStarted(true)
    trackEvent('expectation_check_started')
  }

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)
    
    if (currentStep + 1 >= statements.length) {
      trackEvent('expectation_check_completed', {
        total_questions: statements.length,
        correct_answers: newAnswers.filter((a, i) => a === statements[i].correct).length,
      })
      setShowResult(true)
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setAnswers([])
    setShowResult(false)
    setQuizStarted(false)
  }

  const correctAnswers = answers.filter((a, i) => a === statements[i].correct).length
  const percentage = Math.round((correctAnswers / statements.length) * 100)

  if (!quizStarted) {
    return (
      <section className="py-24 px-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] mb-6 shadow-lg">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Passt Umweltschutztechnik zu Ihnen?{' '}
              <span className="gradient-text">Finden Sie es heraus!</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Haben Sie eine Vorstellung davon, wie das Bachelor-Studium Umweltschutztechnik aussieht? Mit unserem Erwartungscheck können Sie schnell und einfach prüfen, ob Ihre Erwartungen an das Studium realistisch sind.
            </p>
            <Button
              size="lg"
              onClick={handleStart}
              className="text-xl px-8 py-6"
            >
              Erwartungscheck starten
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  if (showResult) {
    return (
      <section className="py-24 px-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl text-center"
          >
            <div className="text-6xl mb-6">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '🤔'}
            </div>
            <h2 className="text-3xl font-bold mb-4">
              {percentage >= 80 
                ? 'Ausgezeichnet!' 
                : percentage >= 60 
                ? 'Gut gemacht!' 
                : 'Weiter lernen!'}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Sie haben {correctAnswers} von {statements.length} Fragen richtig beantwortet ({percentage}%)
            </p>
            {percentage >= 80 && (
              <p className="text-lg text-[#10b981] mb-6 font-semibold">
                Ihre Erwartungen an das Studium Umweltschutztechnik sind sehr realistisch!
              </p>
            )}
            <Button
              size="lg"
              onClick={handleRestart}
              className="text-xl px-8 py-6"
            >
              Erneut starten
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl"
        >
          <div className="mb-6">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Aussage {currentStep + 1} / {statements.length}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / statements.length) * 100}%` }}
                className="bg-gradient-to-r from-[#10b981] to-[#06b6d4] h-2 rounded-full transition-all"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6">
              {statements[currentStep].text}
            </h2>
            <div className="space-y-4">
              <button
                onClick={() => handleAnswer(true)}
                className="w-full p-6 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-[#10b981] hover:bg-[#10b981]/10 transition-all text-left flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-lg font-medium">Stimme zu</span>
              </button>
              <button
                onClick={() => handleAnswer(false)}
                className="w-full p-6 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-left flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center group-hover:bg-red-200 dark:group-hover:bg-red-900/50 transition-colors">
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <span className="text-lg font-medium">Stimme nicht zu</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}




