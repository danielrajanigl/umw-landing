import { motion } from 'motion/react'
import { FileText, Calendar, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from './ui/button'
import { ExternalLink } from './ExternalLink'

const applicationSteps = [
  {
    step: 1,
    title: 'Bewerbungsunterlagen vorbereiten',
    description: 'Sammle alle erforderlichen Dokumente für deine Bewerbung',
    icon: FileText,
  },
  {
    step: 2,
    title: 'Bewerbung einreichen',
    description: 'Reiche deine Bewerbung bis zum 15. Juli ein',
    icon: Calendar,
  },
  {
    step: 3,
    title: 'Eignungsfeststellung',
    description: 'Deine Bewerbungsunterlagen werden geprüft',
    icon: CheckCircle,
  },
  {
    step: 4,
    title: 'Zulassungsbescheid',
    description: 'Erhalte deine Zulassung für das Wintersemester',
    icon: AlertCircle,
  },
]

export function ApplicationInfo() {
  return (
    <section className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Bewerbung</span> & Zulassung
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            So bewirbst du dich für den Bachelor-Studiengang Umweltschutztechnik
          </p>
        </motion.div>

        {/* Application Steps */}
        <div className="mb-16">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#10b981] to-[#06b6d4] hidden md:block"></div>
            <div className="space-y-8">
              {applicationSteps.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative flex gap-6 items-start"
                  >
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center text-white font-bold text-xl shadow-lg z-10">
                      {item.step}
                    </div>
                    <div className="flex-1 rounded-3xl p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center gap-4 mb-3">
                        <Icon className="w-6 h-6 text-[#10b981]" />
                        <h3 className="text-2xl font-bold">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Important Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-3xl p-8 bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 mb-8"
        >
          <h3 className="text-2xl font-bold mb-4">Wichtige Informationen</h3>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
              <span><strong>Bewerbungsschluss:</strong> 15. Juli</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
              <span><strong>Zulassung:</strong> Beschränkt (Eignungsfeststellung)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
              <span><strong>Studienbeginn:</strong> Wintersemester</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
              <span><strong>Praktikum:</strong> Nicht erforderlich</span>
            </li>
          </ul>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <ExternalLink
            href="https://example.com/bewerbung-bachelor"
            source="application_info"
            className="inline-block"
          >
            <Button size="lg" className="text-xl px-8 py-6">
              Jetzt bewerben 🚀
            </Button>
          </ExternalLink>
        </motion.div>
      </div>
    </section>
  )
}

