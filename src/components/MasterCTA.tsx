import { motion } from 'motion/react'
import { Button } from './ui/button'
import { ExternalLink } from './ExternalLink'
import { Briefcase, TrendingUp } from 'lucide-react'

export function MasterCTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <Briefcase className="w-12 h-12 text-[#10b981] mx-auto mb-2" />
              <div className="text-3xl font-bold">98%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Job-Vermittlung</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-[#06b6d4] mx-auto mb-2" />
              <div className="text-3xl font-bold">78k€</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Durchschnittsgehalt</div>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Master für deine <span className="gradient-text">Karriere</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Vertiefe dein Wissen und steigere deine Karrierechancen!
          </p>
          
          <ExternalLink
            href="https://example.com/bewerbung-master"
            source="master_cta"
            className="inline-block"
          >
            <Button size="lg" className="text-xl px-8 py-6">
              Master bewerben 🎓
            </Button>
          </ExternalLink>
        </motion.div>
      </div>
    </section>
  )
}

