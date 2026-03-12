import { motion } from 'motion/react'
import { Button } from './ui/button'
import { ExternalLink } from './ExternalLink'
import { WhatsAppCTA } from './WhatsAppCTA'

export function BachelorCTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Bereit für dein <span className="gradient-text">Bachelor-Studium?</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Starte jetzt deine Karriere in der Umweltschutztechnik!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ExternalLink
              href="https://example.com/bewerbung-bachelor"
              source="bachelor_cta"
              className="inline-block"
            >
              <Button size="lg" className="text-xl px-8 py-6">
                Jetzt bewerben 🚀
              </Button>
            </ExternalLink>
            <WhatsAppCTA />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

