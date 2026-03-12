import { motion } from 'motion/react'
import { Leaf, Zap, Globe, Recycle, Lightbulb, Users } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Nachhaltigkeit',
    description: 'Lerne wie du die Welt grüner machst',
    gradient: 'from-green-400 to-emerald-600',
    emoji: '🌱',
  },
  {
    icon: Zap,
    title: 'Energie',
    description: 'Erneuerbare Energien verstehen',
    gradient: 'from-yellow-400 to-orange-600',
    emoji: '⚡',
  },
  {
    icon: Globe,
    title: 'Global',
    description: 'Internationale Perspektiven',
    gradient: 'from-blue-400 to-cyan-600',
    emoji: '🌍',
  },
  {
    icon: Recycle,
    title: 'Kreislauf',
    description: 'Circular Economy Mastery',
    gradient: 'from-teal-400 to-green-600',
    emoji: '♻️',
  },
  {
    icon: Lightbulb,
    title: 'Forschung',
    description: 'Innovationen entwickeln',
    gradient: 'from-purple-400 to-pink-600',
    emoji: '💡',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Netzwerk fürs Leben',
    gradient: 'from-pink-400 to-rose-600',
    emoji: '🤝',
  },
]

export function Features() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Was dich{' '}
            <span className="gradient-text">erwartet</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            6 Gründe, warum EnviroTech die beste Wahl ist
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group rounded-3xl p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#10b981]/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl mb-2">{feature.emoji}</div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

