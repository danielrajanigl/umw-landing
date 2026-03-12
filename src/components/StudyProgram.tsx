import { motion } from 'motion/react'
import { ImageWithFallback } from './figma/ImageWithFallback'

const semesters = [
  {
    number: 1,
    title: 'Grundlagen',
    description: 'Einführung in natur- und ingenieurwissenschaftliche Grundlagen',
    ects: 30,
    topics: [
      'Höhere Mathematik I (9 ECTS)',
      'Technische Mechanik I (6 ECTS)',
      'Experimentalphysik (6 ECTS)',
      'Raumordnung und Umweltplanung (6 ECTS)',
      'Wahlpflichtfach I: Technische Akustik / Geologie (3 ECTS)',
    ],
  },
  {
    number: 2,
    title: 'Vertiefung Grundlagen',
    description: 'Weiterführung der Grundlagenfächer',
    ects: 27,
    topics: [
      'Höhere Mathematik II (9 ECTS)',
      'Technische Mechanik II (6 ECTS)',
      'Allgemeine und Anorganische Chemie (6 ECTS)',
      'Schlüsselqualifikation (3 ECTS)',
      'Wahlpflichtfach I: Werkstoffkunde / Meteorologie (3 ECTS)',
    ],
  },
  {
    number: 3,
    title: 'Erweiterte Grundlagen',
    description: 'Vertiefung in Mathematik, Chemie und Thermodynamik',
    ects: 27,
    topics: [
      'Höhere Mathematik III (6 ECTS)',
      'Schlüsselqualifikation (3 ECTS)',
      'Grundlagen der Organischen Chemie (6 ECTS)',
      'Technische Thermodynamik I (6 ECTS)',
      'Statistik und Informatik (6 ECTS)',
    ],
  },
  {
    number: 4,
    title: 'Umweltwissenschaften',
    description: 'Fachspezifische Module und Umweltanalytik',
    ects: 33,
    topics: [
      'Fluidmechanik I (6 ECTS)',
      'Umweltbiologie I (6 ECTS)',
      'Grundlagen der Umweltanalytik: Messtechnik (6 ECTS)',
      'Schlüsselqualifikation (3 ECTS)',
      'Technische Thermodynamik II (6 ECTS)',
      'Wahlpflichtfach II: E-Technik+Python / Klimawandel&Anpassung / Umwelthygiene&Schadstoffe (6 ECTS)',
    ],
  },
  {
    number: 5,
    title: 'Ergänzungsmodule',
    description: 'Frei wählbare Umweltmodule aus verschiedenen Bereichen',
    ects: 30,
    topics: [
      'Fluidmechanik II (6 ECTS)',
      'Schlüsselqualifikation (2x 3 ECTS)',
      'Ergänzungsmodule aus den Bereichen (18 ECTS)',
    ],
  },
  {
    number: 6,
    title: 'Bachelorarbeit',
    description: 'Eigene Forschung und Abschlussarbeit',
    ects: 33,
    topics: [
      'Schlüsselqualifikation (3 ECTS)',
      'Ergänzungsmodule aus den Bereichen (18 ECTS)',
      'Bachelorarbeit (12 ECTS)',
    ],
  },
]

const programImages = [
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
  'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
]

export function StudyProgram() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Dein{' '}
            <span className="gradient-text">Studium</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            6 Semester bis zum Bachelor of Science
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-16">
          {semesters.map((semester, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex gap-8 mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <div className="flex-1">
                <div className="rounded-3xl p-8 bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-4xl font-bold text-[#10b981]">
                      Semester {semester.number}
                    </div>
                    <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-bold text-sm">
                      {semester.ects} ECTS
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{semester.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{semester.description}</p>
                  <ul className="space-y-2">
                    {semester.topics.map((topic, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                        <span className="text-[#10b981] mt-1">✓</span>
                        <span className="text-sm">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex items-center justify-center w-12">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] flex items-center justify-center text-white font-bold shadow-lg">
                  {semester.number}
                </div>
              </div>
              <div className="flex-1"></div>
            </motion.div>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {programImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <ImageWithFallback
                src={image}
                alt={`Program ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

