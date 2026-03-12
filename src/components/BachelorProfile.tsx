import { motion } from 'motion/react'
import { GraduationCap, Calendar, Briefcase, Award, Clock, Users } from 'lucide-react'

const profileItems = [
  {
    icon: GraduationCap,
    label: 'Abschluss',
    value: 'Bachelor of Science',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Calendar,
    label: 'Bewerbungsschluss',
    value: '15. Juli',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Briefcase,
    label: 'Praktikum',
    value: 'Nicht erforderlich',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Award,
    label: 'Zulassung',
    value: 'Beschränkt',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Clock,
    label: 'Beginn',
    value: 'Wintersemester',
    color: 'from-teal-500 to-green-500',
  },
  {
    icon: Users,
    label: 'Regelstudienzeit',
    value: '6 Semester',
    color: 'from-indigo-500 to-blue-500',
  },
]

export function BachelorProfile() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Umweltschutztechnik{' '}
            <span className="gradient-text">Kurzprofil</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Alle wichtigen Informationen auf einen Blick
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profileItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  {item.label}
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.value}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20"
        >
          <p className="text-gray-700 dark:text-gray-300 text-center">
            <strong>Hinweis:</strong> Es findet eine Eignungsfeststellung aufgrund der eingereichten Bewerbungsunterlagen statt. 
            Details finden Sie auf der{' '}
            <a href="/bewerbung" className="text-[#10b981] hover:underline font-semibold">
              Bewerbungsseite
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  )
}

