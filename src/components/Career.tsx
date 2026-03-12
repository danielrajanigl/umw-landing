import { motion } from 'motion/react'
import { Briefcase, TrendingUp } from 'lucide-react'

const careers = [
  {
    title: 'Umweltingenieur/in',
    salary: '53.000€ - 70.000€',
    description: 'Umwelttechnik, Emissionsüberwachung, Verfahrenstechnik',
    company: 'TÜV SÜD AG, Industrieunternehmen',
  },
  {
    title: 'Wasser-/Abwassertechniker/in',
    salary: '50.000€ - 68.000€',
    description: 'Wasseraufbereitung, Wasserversorgung, Rückgewinnung',
    company: 'Wasserwirtschaftsbetriebe',
  },
  {
    title: 'Umweltberater/in / EHS-Manager',
    salary: '55.000€ - 75.000€',
    description: 'Umweltberatung, Gutachten, Planung von Umweltprojekten',
    company: 'Ingenieur- und Planungsbüros',
  },
  {
    title: 'Recycling-/Abfallmanager/in',
    salary: '48.000€ - 65.000€',
    description: 'Kreislaufwirtschaft, Abfallmanagement, Recycling-Prozesse',
    company: 'Entsorgungsunternehmen',
  },
  {
    title: 'Umwelt-Compliance Manager/in',
    salary: '58.000€ - 78.000€',
    description: 'Umweltmanagement, Nachhaltigkeit, Prozessoptimierung',
    company: 'Industrieunternehmen, Automobilbranche',
  },
  {
    title: 'Forschungsingenieur/in',
    salary: '52.000€ - 70.000€',
    description: 'Wissenschaftliche Forschung, nachhaltige Technologien',
    company: 'Universitäten, Forschungseinrichtungen',
  },
]

const partners = [
  'TÜV SÜD AG',
  'MANN+HUMMEL GmbH',
  'Wasserwirtschaftsbetriebe',
  'Ingenieur- und Planungsbüros',
  'Industrieunternehmen',
  'Umweltämter & Behörden',
]

export function Career() {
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
            Deine{' '}
            <span className="gradient-text">Karriere</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Top Jobs mit Top-Gehalt
          </p>
        </motion.div>

        {/* Career Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {careers.map((career, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{career.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{career.company}</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{career.description}</p>
              <div className="flex items-center gap-2 text-[#10b981] font-bold">
                <TrendingUp className="w-5 h-5" />
                {career.salary}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Unsere Partner</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                className="rounded-2xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#10b981] hover:shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                <span className="font-semibold text-gray-700 dark:text-gray-300 text-sm text-center">
                  {partner}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

