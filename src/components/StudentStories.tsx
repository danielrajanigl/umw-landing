import { motion } from 'motion/react'
import { Heart, MessageCircle } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

const students = [
  {
    name: 'Lisa',
    age: 22,
    quote: "Von 'Umwelt ist wichtig' zu 'Ich baue die Zukunft'",
    handle: '@lisa_eco',
    likes: 1247,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
  },
  {
    name: 'Max',
    age: 24,
    quote: 'Nach Bachelor direkt Job-Angebote',
    handle: '@max_greentech',
    likes: 892,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
  },
  {
    name: 'Zara',
    age: 21,
    quote: 'Passion + gutes Gehalt = Win-win',
    handle: '@zara_sustainable',
    likes: 1534,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
  },
]

export function StudentStories() {
  return (
    <section id="stories" className="py-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Echte{' '}
            <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Von Studierenden, für Studierende
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {students.map((student, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl overflow-hidden bg-white dark:bg-gray-800 shadow-xl hover:scale-105 transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={student.image}
                  alt={student.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{student.name}, {student.age}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{student.handle}</p>
                  </div>
                </div>

                {/* Quote Bubble */}
                <div className="mb-4 p-4 rounded-2xl bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
                  <p className="text-gray-700 dark:text-gray-300 italic">"{student.quote}"</p>
                </div>

                {/* Engagement */}
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                    <span>{student.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-5 h-5" />
                    <span>{Math.floor(student.likes / 10)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-semibold hover:opacity-90 transition-all hover:scale-105">
            Folge uns auf Social Media 📱
          </button>
        </motion.div>
      </div>
    </section>
  )
}

