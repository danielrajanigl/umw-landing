import { motion } from 'motion/react'
import { SEO } from '../components/SEO'
import { Calendar, MapPin, Users } from 'lucide-react'

const events = [
  {
    title: "Infotag Umweltschutztechnik",
    date: "15. März 2024",
    location: "Campus Hauptgebäude",
    attendees: 120,
    description: "Lerne alles über das Studium und triff Studierende"
  },
  {
    title: "Workshop: Nachhaltige Energie",
    date: "22. März 2024",
    location: "Labor 3",
    attendees: 45,
    description: "Praktischer Workshop zu erneuerbaren Energien"
  },
  {
    title: "Campus Festival",
    date: "5. April 2024",
    location: "Campus Außenbereich",
    attendees: 500,
    description: "Das große Frühlingsfest mit Live-Musik und Food"
  }
]

export function Events() {
  return (
    <main className="min-h-screen pt-32 pb-24 px-6">
      <SEO
        title="Events & Termine | EnviroTech Campus"
        description="Infotage, Workshops, Campus Festival - Erlebe EnviroTech live! Komm vorbei und lerne uns kennen."
        url="https://was-ist-uschi.de/events"
      />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Events & <span className="gradient-text">Termine</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Komm vorbei und erlebe EnviroTech live!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl p-6 bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all"
            >
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-[#10b981]" />
                <span className="text-sm font-semibold text-[#10b981]">{event.date}</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{event.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {event.attendees} Teilnehmer
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}

