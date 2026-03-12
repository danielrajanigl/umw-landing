import { motion } from 'motion/react'
import { Brain, Heart, Target, CheckCircle } from 'lucide-react'

const skills = [
  {
    title: 'Großes Interesse an Technik, Mathematik und Naturwissenschaften',
    description: 'Diese bilden das Werkzeug, um wirklich etwas in der Welt bewegen zu können.',
  },
  {
    title: 'Bereitschaft für technische Lösungen',
    description: 'Bereitschaft, technische Lösungen für die Umweltprobleme zu entwickeln, umzusetzen und zu optimieren.',
  },
  {
    title: 'Innovatives Denken',
    description: 'Aus konventionellen Denkmustern ausbrechen und wagen über den "Tellerrand" zu schauen, um neue unkonventionelle Ideen in neue Innovationen umsetzen zu können.',
  },
  {
    title: 'Teamfähigkeit und Eigeninitiative',
    description: 'Sie spielen eine entscheidende Rolle sowohl für den Erfolg im Studium als auch in der Lösung von Umweltfragen im späteren Berufsleben – denn die Probleme sind zu komplex, als dass man sie alleine lösen könnte.',
  },
  {
    title: 'Durchhaltevermögen',
    description: 'Die Lösung komplexer technischer Probleme benötigt Zeit und die Bereitschaft, nicht immer den leichtesten Weg zu wählen.',
  },
]

const interests = [
  {
    title: 'Begeisterung für Umweltbelange',
    description: 'Grundlegendes Interesse an Umweltthemen und Nachhaltigkeit.',
  },
  {
    title: 'Offenheit für neue Technologien',
    description: 'Es sind längst nicht alle Umweltprobleme bekannt, deshalb muss man auch zukünftigen Fragestellungen offen und problemorientiert gegenübertreten. Darum sollten Sie Interesse an neuen, nachhaltigen Technologien haben.',
  },
  {
    title: 'Vernetztes Denken',
    description: 'Im Studium und im Beruf müssen verschiedene Disziplinen zusammengebracht werden. Mit einem naturwissenschaftlich-technischen Ansatz können die Probleme unserer Zeit gelöst werden.',
  },
]

export function SkillsInterests() {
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
            Passt es zu mir?{' '}
            <span className="gradient-text">Fähigkeiten & Interessen</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Was du mitbringen solltest
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Fähigkeiten */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center shadow-lg">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Fähigkeiten</h3>
            </div>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-4 rounded-2xl bg-white/50 dark:bg-gray-800/50 border border-[#10b981]/20"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{skill.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{skill.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interessen */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 bg-gradient-to-br from-[#06b6d4]/10 to-[#10b981]/10 border border-[#06b6d4]/20"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#06b6d4] to-[#10b981] flex items-center justify-center shadow-lg">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold">Interessen</h3>
            </div>
            <div className="space-y-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-4 rounded-2xl bg-white/50 dark:bg-gray-800/50 border border-[#06b6d4]/20"
                >
                  <div className="flex items-start gap-3">
                    <Target className="w-6 h-6 text-[#06b6d4] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{interest.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{interest.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

