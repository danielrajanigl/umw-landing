import { motion } from 'motion/react'
import { GraduationCap, Briefcase, Users, TrendingUp, ExternalLink, ArrowRight } from 'lucide-react'
import { ExternalLink as ExternalLinkComponent } from './ExternalLink'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

const careerPaths = [
  'Technische Leitung in kommunalen bzw. industriellen Betrieben',
  'Projektmanagement für Planungs-, Entwicklungs- oder Bauprojekte',
  'Teamleitung in unterschiedlichsten Projekten',
  'Projektleitung',
  'Energieberatung',
  'Laborleitung',
  'Umweltmanagement',
  'Forschung & Entwicklung',
  'Technischer Vertrieb',
  'Immissionsschutz',
  'Planung und Genehmigung',
]

const alumni = [
  {
    name: 'Dr.-Ing. Aline Schäfer Rodrigues Silva',
    position: 'Forschungsingenieurin',
    company: 'Robert Bosch GmbH',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    name: 'M.Sc. Quentin Pfaff',
    position: 'Projektleiter',
    company: 'Stadtwerke Stuttgart',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'Sofia Engelmeier',
    position: 'Projektingenieurin',
    company: 'AECOM Deutschland GmbH',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  },
]

export function MasterCareer() {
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
            Perspektiven nach dem{' '}
            <span className="gradient-text">Bachelor-Studium</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Master-Studium und Karrieremöglichkeiten
          </p>
        </motion.div>

        {/* Master Study */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center shadow-lg flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-3">Master-Studium</h3>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                  Nach dem Bachelorstudiengang Umweltschutztechnik haben Sie die Möglichkeit, Ihr Studium an der Universität Stuttgart mit dem Masterstudiengang Umweltschutztechnik nahtlos weiterzuführen.
                </p>
                <div className="flex flex-wrap gap-4">
                  <ExternalLinkComponent
                    href="/master"
                    source="master_career_master_link"
                    className="inline-block"
                  >
                    <Button size="lg" className="text-lg px-6 py-3">
                      Umweltschutztechnik M.Sc.
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </ExternalLinkComponent>
                  <ExternalLinkComponent
                    href="https://www.uni-stuttgart.de/master-umweltschutztechnik"
                    source="master_career_more_info"
                    className="inline-block"
                  >
                    <Button variant="outline" size="lg" className="text-lg px-6 py-3">
                      Weitere Informationen zum Master-Studiengang
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </ExternalLinkComponent>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Paths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center shadow-lg">
              <Briefcase className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-3xl font-bold">Job & Karriere</h3>
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
            Neben dem weiterführenden Masterstudiengang qualifiziert der Bachelorabschluss Umweltschutztechnik für vielfältige berufliche Tätigkeiten als Ingenieur*in in Unternehmen und dem öffentlichen Sektor auf nationaler und internationaler Ebene. Mögliche Karrieren sind:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {careerPaths.map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:border-[#10b981] hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">{path}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center mt-6 text-lg font-semibold text-[#10b981]">
            und vieles mehr
          </p>
        </motion.div>

        {/* Alumni */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#06b6d4] to-[#10b981] flex items-center justify-center shadow-lg">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-3xl font-bold">Das sagen unsere Ehemaligen</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {alumni.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="rounded-3xl p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] mb-4 mx-auto overflow-hidden">
                  <ImageWithFallback
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-xl font-bold text-center mb-2">{person.name}</h4>
                <p className="text-[#10b981] font-semibold text-center mb-1">{person.position}</p>
                <p className="text-gray-600 dark:text-gray-400 text-center text-sm">{person.company}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

