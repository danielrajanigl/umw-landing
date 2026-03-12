import { motion } from 'motion/react'
import { TrendingUp, Shield, Network, Target, CheckCircle, Globe } from 'lucide-react'

const keyMessages = [
  {
    icon: Shield,
    title: 'Zukunftssichere Karriere',
    description: 'Deutschland gilt als globaler Marktführer in der Umwelttechnik. Durch steigende Anforderungen an Nachhaltigkeit, Umwelt- und Ressourcenschutz entsteht eine hohe Nachfrage nach Fachkräften.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Network,
    title: 'Super vernetztes Alumni-Netzwerk',
    description: 'Durch das super vernetzte Umweltschutztechnik-Alumni-Netzwerk finden nahezu alle Absolventen hochqualifizierte, zukunftssichere Jobs.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Solide Gehälter',
    description: 'Durchschnittliches Bruttojahresgehalt für Umwelt-/Umweltingenieur:innen liegt bei etwa 53.000 €/Jahr - mit Master-Abschluss deutlich höher.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Breite Vielfalt an Einsatzfeldern',
    description: 'Von klassischer Umwelttechnik über Industrie, Energie, Wasser- und Abfallwirtschaft bis zu Consulting, Behörden und Forschung - du bist flexibel und unabhängig.',
    gradient: 'from-orange-500 to-red-500',
  },
]

const industries = [
  {
    title: 'Wasser- & Abwasserwirtschaft',
    description: 'Wasseraufbereitung, Wasserversorgung, Rückgewinnung',
    companies: ['Wasserwirtschaftsbetriebe', 'Abwassertechnik-Firmen'],
  },
  {
    title: 'Entsorgung & Recycling',
    description: 'Kreislaufwirtschaft, Abfallmanagement, Recycling-Prozesse',
    companies: ['Entsorgungsanlagen', 'Recycling-Unternehmen'],
  },
  {
    title: 'Umwelt- & Verfahrenstechnik',
    description: 'Industrie und Produktion, Umwelt-Compliance, Emissionsüberwachung',
    companies: ['Industriebetriebe', 'Produktionsunternehmen'],
  },
  {
    title: 'Ingenieur- & Planungsbüros',
    description: 'Umweltberatung, EHS-Management, Gutachten, Planung',
    companies: ['Consulting-Firmen', 'Planungsbüros'],
  },
  {
    title: 'Öffentlicher Sektor',
    description: 'Umweltämter, Behörden, Umweltüberwachung, Genehmigungsverfahren',
    companies: ['Umweltbehörden', 'Öffentliche Infrastruktur'],
  },
  {
    title: 'Forschung & Entwicklung',
    description: 'Wissenschaftliche Institutionen, Umweltforschung, nachhaltige Technologien',
    companies: ['Universitäten', 'Forschungseinrichtungen'],
  },
]

const companies = [
  { name: 'TÜV SÜD AG', location: 'Mannheim / Baden-Württemberg', focus: 'Umwelttechnik, Emissionsüberwachung' },
  { name: 'MANN+HUMMEL GmbH', location: 'Ludwigsburg', focus: 'Filter- & Umwelttechnik' },
  { name: 'Ingenieur- und Planungsbüros', location: 'Süddeutschland', focus: 'Umwelt- und Immissionsschutz' },
  { name: 'Wasser-/Abwasser-Unternehmen', location: 'Baden-Württemberg', focus: 'Wasseraufbereitung' },
  { name: 'Industrieunternehmen', location: 'Süddeutschland', focus: 'Umweltmanagement, Nachhaltigkeit' },
  { name: 'Umweltämter & Behörden', location: 'Baden-Württemberg', focus: 'Umweltrecht & Umweltprüfung' },
]

export function CareerMessage() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Warum Umweltschutztechnik?{' '}
            <span className="gradient-text">Deine Zukunftssichere Karriere</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8">
            Deutschland gilt als <strong>globaler Marktführer</strong> in der Umwelttechnik. 
            Durch steigende Anforderungen an Nachhaltigkeit, Umwelt- und Ressourcenschutz entsteht eine 
            <strong> hohe Nachfrage nach Fachkräften</strong> mit Umwelttechnik-Kompetenz.
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-bold text-lg shadow-lg">
            <Network className="w-6 h-6" />
            <span>Durch unser super vernetztes Alumni-Netzwerk finden nahezu alle Absolventen hochqualifizierte Jobs</span>
          </div>
        </motion.div>

        {/* Key Messages */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {keyMessages.map((message, index) => {
            const Icon = message.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="rounded-3xl p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${message.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{message.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{message.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Industries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            Branchen & Berufsfelder für Umweltschutztechnik-Studierte
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                className="rounded-2xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">{industry.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{industry.description}</p>
                    <div className="text-xs text-[#10b981] font-semibold">
                      {industry.companies.join(' • ')}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Companies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            Arbeitgeber in Süddeutschland
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                className="rounded-2xl p-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-[#10b981] hover:shadow-lg transition-all duration-300"
              >
                <h4 className="font-bold text-lg mb-2">{company.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  📍 {company.location}
                </p>
                <p className="text-sm text-[#10b981] font-medium">
                  {company.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Future Outlook */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="rounded-3xl p-8 bg-gradient-to-r from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20"
        >
          <div className="flex items-start gap-4 mb-6">
            <Target className="w-12 h-12 text-[#10b981] flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold mb-4">Zukunftsperspektive & Job-Sicherheit</h3>
              <div className="space-y-3 text-gray-700 dark:text-gray-300">
                <p>
                  <strong>Wandel vom Nischen-Umweltschutz zur technischen Infrastruktur:</strong> 
                  Umwelttechnik ist essenziell für Wirtschaft, Städtebau und Umweltmanagement.
                </p>
                <p>
                  <strong>Breite Vielfalt an Einsatzfeldern:</strong> 
                  Von klassischer Umwelttechnik über Industrie, Energie, Wasser- und Abfallwirtschaft 
                  bis zu Consulting, Behörden und Forschung - du bist flexibel und unabhängig von einzelnen Industriezweigen.
                </p>
                <p>
                  <strong>Starke Basis in Süddeutschland:</strong> 
                  Baden-Württemberg und Bayern bieten eine nennenswerte Basis an Industrie, Mittelstand 
                  und Umwelt-/Engineering-Firmen, was Jobmöglichkeiten erhöht.
                </p>
                <p>
                  <strong>Gesellschaftlicher Wandel:</strong> 
                  Umwelt- und Nachhaltigkeitsthemen bekommen gesellschaftlich und politisch immer mehr Gewicht - 
                  das bedeutet, dass Regulierungen, Umweltstandards und damit auch Nachfrage nach Spezialist:innen 
                  wahrscheinlich eher <strong>steigen als sinken</strong>.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}




