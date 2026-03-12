import { motion } from 'motion/react'
import { GraduationCap, Users, BookOpen, MessageCircle, ExternalLink } from 'lucide-react'
import { ExternalLink as ExternalLinkComponent } from './ExternalLink'

const supportPrograms = [
  {
    icon: GraduationCap,
    title: 'MINT-Kolleg Baden Württemberg',
    description: 'Das MINT-Kolleg bereitet Sie vor auf ein Fachstudium in den MINT-Fächern (Mathematik, Informatik, Naturwissenschaften, Technik). Darüber hinaus bietet es Unterstützung für Studierende in der Studieneingangsphase.',
    link: 'https://www.mint-kolleg.de',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'MentorING',
    description: 'Studentische Tutoren und Tutorinnen aus höheren Fachsemestern unterstützen Sie im MentorING-Programm zusammen mit den Mentorinnen und Mentoren (Professor:innen) in Gruppen-Treffen bei Ihrem Studieneinstieg.',
    link: 'https://www.uni-stuttgart.de/mentoring',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: BookOpen,
    title: 'Zentrale Studienberatung (ZSB)',
    description: 'Die ZSB unterstützen Sie durch Informationen und Beratungsangebote bei der richtigen Studienwahl, begleiten Sie bei Ihrem Studieneinstieg und hilft Ihnen durch ein erfolgreiches Studium.',
    link: 'https://www.uni-stuttgart.de/studienberatung',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: MessageCircle,
    title: 'Fachstudienberatung und Quereinstieg',
    description: 'Spezielle Fragen zum Studium Umweltschutztechnik, Praktika, späteren Jobs und ob Sie wirklich was für die Umwelt bewegen können? Oder ist Ihr aktuelles Studium doch nicht das Richtige für Sie? Sprechen Sie uns an!',
    link: 'mailto:fachstudienberatung@uni-stuttgart.de',
    gradient: 'from-orange-500 to-red-500',
  },
]

export function StudySupport() {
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
            Gut betreut durchs{' '}
            <span className="gradient-text">Studium</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Umfassende Unterstützung von Anfang an
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {supportPrograms.map((program, index) => {
            const Icon = program.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-3xl p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{program.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{program.description}</p>
                <ExternalLinkComponent
                  href={program.link}
                  source={`study_support_${index}`}
                  className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#06b6d4] font-semibold transition-colors"
                >
                  Mehr erfahren
                  <ExternalLink className="w-4 h-4" />
                </ExternalLinkComponent>
              </motion.div>
            )
          })}
        </div>

        {/* Fachgruppe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-3xl p-6 bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20"
        >
          <h3 className="text-2xl font-bold mb-3">Fachgruppe Umweltschutztechnik</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Fragen zum Umweltschutztechnikstudium beantworten Studierende der Fachgruppe beim hybriden Ohne-Eltern-Abend.
          </p>
          <ExternalLinkComponent
            href="https://www.uni-stuttgart.de/fachgruppe-umweltschutztechnik"
            source="study_support_fachgruppe"
            className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#06b6d4] font-semibold transition-colors"
          >
            Aktuelle Termine finden
            <ExternalLink className="w-4 h-4" />
          </ExternalLinkComponent>
        </motion.div>
      </div>
    </section>
  )
}

