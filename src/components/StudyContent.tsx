import { motion } from 'motion/react'
import { Target, Globe, Lightbulb, Zap } from 'lucide-react'

const studyAreas = [
  {
    icon: Target,
    title: 'Sustainable Development Goals',
    description: 'Umsetzung der Ziele der Vereinten Nationen für nachhaltige Entwicklung',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: 'EU Green Deal',
    description: 'Beitrag zu Europas Strategie für Klimaneutralität und Nachhaltigkeit',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Klimaneutralität',
    description: 'Technische Lösungen für internationale Klimaziele entwickeln',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Lightbulb,
    title: 'Water Reuse',
    description: 'Innovative Ansätze für nachhaltiges Wassermanagement',
    gradient: 'from-teal-500 to-cyan-500',
  },
]

export function StudyContent() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Studieninhalte &{' '}
            <span className="gradient-text">Ziele</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Mit diesen Kenntnissen können gesellschaftliche Ziele umgesetzt werden wie die Sustainable Development Goals der Vereinten Nationen, der EU Green Deal und Klimaneutralität als internationale Ziele sowie Water Reuse als nationales Ziel.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {studyAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${area.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{area.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{area.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}




