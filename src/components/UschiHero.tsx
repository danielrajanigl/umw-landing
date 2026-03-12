import { motion } from 'motion/react'
import { Button } from './ui/button'
import { trackEvent } from '../lib/analytics'
import { ExternalLink } from './ExternalLink'

export function UschiHero() {
  return (
    <section className="pt-32 pb-24 px-6 min-h-screen flex items-center">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-8xl md:text-9xl mb-4"
          >
            🌱
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-bold gradient-text mb-4">
            Was ist USCHI?
          </h1>
          
          <p className="text-3xl md:text-4xl text-gray-600 dark:text-gray-300 mb-8">
            Die coolste Uni für Umweltschutztechnik! 
            <br />
            <span className="text-2xl md:text-3xl">No cap. 🚀</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ExternalLink
              href="https://example.com/bewerbung"
              source="uschi_hero_cta"
              className="inline-block"
            >
              <Button size="lg" className="text-xl px-8 py-6">
                Jetzt bewerben! 🎓
              </Button>
            </ExternalLink>
          </div>

          {/* Meme Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            <div className="rounded-3xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
              <div className="text-4xl mb-2">🔥</div>
              <p className="font-bold">98% würden weiterempfehlen</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">No cap fr</p>
            </div>
            <div className="rounded-3xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
              <div className="text-4xl mb-2">💸</div>
              <p className="font-bold">78k€ Durchschnittsgehalt</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Bread secured</p>
            </div>
            <div className="rounded-3xl p-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
              <div className="text-4xl mb-2">🌍</div>
              <p className="font-bold">Rette die Welt</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Literally</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

