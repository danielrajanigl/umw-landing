import { useState } from 'react'
import { motion } from 'motion/react'
import { Play, TrendingUp, Users, Award } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { trackEvent } from '../lib/analytics'

export function VideoHero() {
  const [videoPlayed, setVideoPlayed] = useState(false)

  const handlePlayClick = () => {
    if (!videoPlayed) {
      trackEvent('video_play', { video_name: 'hero_video', location: 'homepage' })
      setVideoPlayed(true)
      
      // Simulate video completion after 30 seconds
      setTimeout(() => {
        trackEvent('video_complete', { video_name: 'hero_video', location: 'homepage' })
      }, 30000)
    }
  }
  return (
    <section className="pt-32 pb-24 px-6 min-h-screen flex items-center">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10b981]/10 text-[#10b981] text-sm font-medium">
              <Award className="w-4 h-4" />
              No. 1 Umweltschutztechnik Uni Stuttgart
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Mache den Unterschied{' '}
              <span className="gradient-text">🌍</span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Klimawandel, Luftverschmutzung, Wassermangel, Hitze, Hochwasser und Müllberge – weltweit kämpfen Länder mit einer langen Liste von Umweltproblemen. Der Studiengang Umweltschutztechnik kombiniert natur- und ingenieurwissenschaftliche Inhalte und Methoden, um technische Lösungen für aktuelle Umweltprobleme zu entwickeln.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#10b981]" />
                <div>
                  <div className="text-2xl font-bold">7</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Studierende</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#06b6d4]" />
                <div>
                  <div className="text-2xl font-bold">-300%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Growth</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://example.com/bewerbung"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('external_application_click', { source: 'hero_cta', location: 'homepage' })}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-semibold hover:opacity-90 transition-all hover:scale-105"
              >
                Jetzt bewerben 🚀
              </a>
              <button 
                onClick={() => trackEvent('cta_click', { cta_type: 'learn_more', location: 'hero' })}
                className="px-8 py-4 rounded-2xl border-2 border-gray-300 dark:border-gray-700 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                Mehr erfahren
              </button>
            </div>
          </motion.div>

          {/* Right Column - Video Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?w=1080"
                alt="EnviroTech Campus"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayClick}
                  className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl"
                >
                  <Play className="w-8 h-8 text-[#10b981] ml-1" fill="currentColor" />
                </motion.button>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-4 -right-4 px-4 py-2 rounded-2xl bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="text-sm font-bold">100% Real</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">No Cap</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

