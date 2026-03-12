import { motion } from 'motion/react'
import { TrendingUp, Award, Zap, Target } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold">
      {count}{suffix}
    </div>
  )
}

const stats = [
  {
    icon: TrendingUp,
    value: 98,
    suffix: '%',
    label: 'Job-Vermittlung',
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    icon: Award,
    value: 60,
    suffix: '.000€',
    label: 'Einstieggehalt',
    gradient: 'from-yellow-400 to-orange-600',
  },
  {
    icon: Zap,
    value: 250,
    suffix: '+',
    label: 'Partner-Unternehmen',
    gradient: 'from-blue-400 to-cyan-600',
  },
  {
    icon: Target,
    value: 94,
    suffix: '%',
    label: 'Weiterempfehlung',
    gradient: 'from-purple-400 to-pink-600',
  },
]

export function ImpactStats() {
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
            Zahlen, die{' '}
            <span className="gradient-text">sprechen</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Warum Umweltschutztechnik die beste Wahl ist
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`rounded-3xl p-8 bg-gradient-to-br ${stat.gradient} text-white hover:scale-105 transition-transform duration-300 shadow-xl`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7" />
                </div>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                <div className="text-white/90 mt-2 text-lg">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block px-6 py-3 rounded-2xl bg-[#10b981]/10 text-[#10b981] font-semibold">
            💡 Noch Fragen? Schreib uns!
          </div>
        </motion.div>
      </div>
    </section>
  )
}

