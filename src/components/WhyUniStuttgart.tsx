import { motion } from 'motion/react'
import { Users, Globe, GraduationCap, Award } from 'lucide-react'

const reasons = [
  {
    icon: Users,
    title: 'Gut betreut durchs Studium',
    description: 'Umfassende Unterstützung durch MINT-Kolleg, MentorING, Studienberatung und Fachgruppe',
    gradient: 'from-blue-500 to-cyan-500',
    link: '/studienverlauf',
  },
  {
    icon: Globe,
    title: 'Studium im Ausland',
    description: 'Viele Optionen für internationale Erfahrungen: Austauschprogramme, Partneruniversitäten und Stipendien',
    gradient: 'from-green-500 to-emerald-500',
    link: '/studienverlauf',
  },
  {
    icon: GraduationCap,
    title: 'Veranstaltungen im Bereich Ingenieur- und Naturwissenschaften',
    description: 'Vielfältige Veranstaltungen und Workshops zu aktuellen Themen',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Award,
    title: 'Akkreditierung',
    description: 'Die Qualität des Studiengangs ist in einem Zertifizierungsverfahren geprüft',
    gradient: 'from-orange-500 to-red-500',
  },
]

export function WhyUniStuttgart() {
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
            Warum Umweltschutztechnik an der{' '}
            <span className="gradient-text">Universität Stuttgart</span> studieren?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Gut zu wissen
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.a
                key={index}
                href={reason.link || '#'}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-3xl p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${reason.link ? 'cursor-pointer' : ''}`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{reason.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{reason.description}</p>
              </motion.a>
            )
          })}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid md:grid-cols-2 gap-6"
        >
          <div className="rounded-3xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <h4 className="text-xl font-bold mb-3">Zentrale Studienberatung</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <a href="tel:+4971168582133" className="hover:text-[#10b981] transition-colors">
                +49 711 685 82133
              </a>
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Allgemeine Fragen zum Studium
            </p>
          </div>
          <div className="rounded-3xl p-6 bg-gradient-to-br from-[#06b6d4]/10 to-[#10b981]/10 border border-[#06b6d4]/20">
            <h4 className="text-xl font-bold mb-3">Prof. Dr.-Ing. habil. Daniel Dobslaw</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <a href="tel:+4971168565406" className="hover:text-[#10b981] transition-colors">
                +49 711 685 65406
              </a>
            </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Fachspezifische Fragen zum Studiengang
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

