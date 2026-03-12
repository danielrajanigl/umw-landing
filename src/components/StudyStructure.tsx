import { motion } from 'motion/react'
import { BookOpen, FileText, CheckCircle, ExternalLink } from 'lucide-react'
import { ExternalLink as ExternalLinkComponent } from './ExternalLink'

const tools = [
  'Mathematik',
  'Chemie',
  'Biologie',
  'Technische Mechanik',
  'Fluidmechanik',
  'Thermodynamik',
  'Meteorologie',
  'Geologie',
  'Raumordnung & Umweltplanung',
  'Umweltmesstechnik',
  'Umweltrecht',
]

const moduleTypes = [
  {
    type: 'Pflichtmodule',
    ects: 102,
    color: 'bg-blue-500',
    description: 'Verbindliche Module für alle Studierenden',
  },
  {
    type: 'Wahl-Pflichtmodule',
    ects: 12,
    color: 'bg-cyan-500',
    description: 'Auswahl aus vorgegebenen Modulen',
  },
  {
    type: 'Ergänzungsmodule',
    ects: 36,
    color: 'bg-teal-500',
    description: 'Frei wählbare Module aus verschiedenen Bereichen',
  },
  {
    type: 'Schlüsselqualifikationen',
    ects: 18,
    color: 'bg-purple-500',
    description: 'Überfachliche Kompetenzen',
  },
  {
    type: 'Bachelorarbeit',
    ects: 12,
    color: 'bg-green-500',
    description: 'Eigene Forschungsarbeit',
  },
]

export function StudyStructure() {
  const totalEcts = moduleTypes.reduce((sum, type) => sum + type.ects, 0)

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
            Studienaufbau und{' '}
            <span className="gradient-text">Studieninhalte</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-6">
            Antworten auf Klimawandel, Mikroplastik, PFAS im Boden, Reuse-Konzepte, Smart Grids oder soziale Vulnerabilität in Städten erfordern ein breites, interdisziplinäres Wissen in Natur-, Ingenieur- und Umweltwissenschaften – den Werkzeugkasten für Umweltschutzstudierende.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
            Werkzeuge wie Mathe, Chemie, Bio, Technische Mechanik, Fluidmechanik, Thermodynamik, Meteorologie, Geologie, Raumordnung & Umweltplanung, Umweltmesstechnik und Umweltrecht erlernen Sie im 1. bis 4. Semester. Der frei wählbare Umweltmodulkatalog im 5. und 6. Semester und die eigenständig durchgeführte Bachelorarbeit erlauben Ihnen durch moderne Lehrformate eine fachspezifische und anwendungsorientierte Ausbildung und sind die Basis für das Master-Studium.
          </p>
        </motion.div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Ihr Werkzeugkasten</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 text-gray-700 dark:text-gray-300 font-medium"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Module Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">
            Infos zu Modularten, ECTS und Co. im Bachelor-Studium
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {moduleTypes.map((moduleType, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="rounded-3xl p-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className={`w-12 h-12 rounded-xl ${moduleType.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {moduleType.ects}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{moduleType.type}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{moduleType.ects} ECTS</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{moduleType.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <div className="inline-block px-6 py-3 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-bold text-xl shadow-lg">
              Gesamt: {totalEcts} ECTS
            </div>
          </div>
        </motion.div>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="rounded-3xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <div className="flex items-center gap-4 mb-4">
              <BookOpen className="w-8 h-8 text-[#10b981]" />
              <h3 className="text-xl font-bold">Studienplan und Modulhandbuch</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Studienaufbau und ausführliche Modulinformationen mit Klick auf das Buch-Symbol
            </p>
            <ExternalLinkComponent
              href="https://www.uni-stuttgart.de/modulhandbuch"
              source="study_structure_modulhandbuch"
              className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#06b6d4] font-semibold transition-colors"
            >
              Zum Modulhandbuch
              <ExternalLink className="w-4 h-4" />
            </ExternalLinkComponent>
          </div>

          <div className="rounded-3xl p-6 bg-gradient-to-br from-[#06b6d4]/10 to-[#10b981]/10 border border-[#06b6d4]/20">
            <div className="flex items-center gap-4 mb-4">
              <FileText className="w-8 h-8 text-[#06b6d4]" />
              <h3 className="text-xl font-bold">PDF-Datei</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Die PDF-Datei ist nicht digital barrierefrei. Wenn Sie Schwierigkeiten haben, diese zu lesen, wenden Sie sich bitte an das Studiengangmanagement.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <CheckCircle className="w-4 h-4 inline mr-1 text-[#10b981]" />
              Alternative Formate verfügbar
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}




