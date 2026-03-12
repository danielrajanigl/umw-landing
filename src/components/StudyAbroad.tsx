import { motion } from 'motion/react'
import { Globe, Plane, Languages, Award, ExternalLink } from 'lucide-react'
import { ExternalLink as ExternalLinkComponent } from './ExternalLink'

const benefits = [
  {
    icon: Globe,
    title: 'Interkultureller Austausch',
    description: 'Lerne neue Kulturen kennen und erweitere deinen Horizont',
  },
  {
    icon: Languages,
    title: 'Fremdsprachenkenntnisse',
    description: 'Verbessere deine Sprachkenntnisse im Ausland',
  },
  {
    icon: Award,
    title: 'Persönliche Weiterentwicklung',
    description: 'Wachse über dich hinaus und sammle wertvolle Erfahrungen',
  },
  {
    icon: Plane,
    title: 'Weltweite Freundschaften',
    description: 'Knüpfe Kontakte fürs Leben',
  },
]

const options = [
  'Ein- bis zweisemestriger Studienaufenthalt',
  'Sprachkurse',
  'Praktika im Ausland',
  'Summer Schools',
]

export function StudyAbroad() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ein Semester im{' '}
            <span className="gradient-text">Ausland</span> studieren?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Während Ihres Bachelor-Studiums haben Sie viele Optionen, internationale Erfahrungen zu sammeln. Austauschprogramme, Partneruniversitäten und Stipendien erleichtern den Schritt ins Ausland.
          </p>
        </motion.div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center mb-4 shadow-lg mx-auto">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-3xl p-8 bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 mb-8"
        >
          <h3 className="text-2xl font-bold mb-6">Ihre Möglichkeiten:</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#10b981]"></div>
                <span className="text-gray-700 dark:text-gray-300">{option}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Das Dezernat Internationales hilft Ihnen, Ihren Aufenthalt zu verwirklichen.
          </p>
          <ExternalLinkComponent
            href="https://www.uni-stuttgart.de/internationales"
            source="study_abroad_info"
            className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#06b6d4] font-semibold transition-colors"
          >
            Erfahren Sie mehr über Ihre Möglichkeiten
            <ExternalLink className="w-4 h-4" />
          </ExternalLinkComponent>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-bold mb-3">Alles Wichtige zum Auslandsaufenthalt:</h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-[#10b981]">•</span>
              <span>Gruppenberatungen</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#10b981]">•</span>
              <span>Partnerhochschulen</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#10b981]">•</span>
              <span>Sprachvoraussetzungen</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#10b981]">•</span>
              <span>Bewerbungsfristen</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#10b981]">•</span>
              <span>Finanzierung</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

