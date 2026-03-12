import { motion } from 'motion/react'
import { Star } from 'lucide-react'

const reviews = [
  {
    platform: 'Instagram',
    username: '@sarah_eco',
    avatar: '👩‍🔬',
    quote: 'Literally the best decision ever. No cap.',
    rating: 5,
    date: '2 days ago',
  },
  {
    platform: 'TikTok',
    username: '@eco_max',
    avatar: '🧑‍💻',
    quote: 'Unreal how good this program is. 10/10 would recommend',
    rating: 5,
    date: '1 week ago',
  },
  {
    platform: 'Reddit',
    username: 'u/greentech_student',
    avatar: '🌱',
    quote: 'Best investment in my future. The professors are amazing!',
    rating: 5,
    date: '3 days ago',
  },
  {
    platform: 'LinkedIn',
    username: 'Lisa M.',
    avatar: '👩‍🎓',
    quote: 'Got a job offer before graduation. This program is incredible.',
    rating: 5,
    date: '5 days ago',
  },
  {
    platform: 'Instagram',
    username: '@tech_zara',
    avatar: '💚',
    quote: 'The community here is everything. So supportive!',
    rating: 5,
    date: '1 week ago',
  },
  {
    platform: 'TikTok',
    username: '@sustainable_life',
    avatar: '♻️',
    quote: 'Changed my life. Period.',
    rating: 5,
    date: '4 days ago',
  },
]

export function SocialProof() {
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
            Was andere{' '}
            <span className="gradient-text">sagen</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Echte Reviews von echten Studierenden
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl p-6 bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{review.avatar}</div>
                  <div>
                    <div className="font-bold">{review.username}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{review.platform}</div>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-[#10b981]/10 text-[#10b981] text-xs font-semibold">
                  {review.platform}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 mb-3 italic">
                "{review.quote}"
              </p>

              {/* Date */}
              <div className="text-sm text-gray-500">{review.date}</div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="grid md:grid-cols-3 gap-6 text-center"
        >
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <div className="text-4xl font-bold text-[#10b981] mb-2">4.9/5</div>
            <div className="text-gray-700 dark:text-gray-300">Durchschnittsbewertung</div>
          </div>
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <div className="text-4xl font-bold text-[#10b981] mb-2">2.4k+</div>
            <div className="text-gray-700 dark:text-gray-300">Reviews</div>
          </div>
          <div className="rounded-3xl p-8 bg-gradient-to-br from-[#10b981]/10 to-[#06b6d4]/10 border border-[#10b981]/20">
            <div className="text-4xl font-bold text-[#10b981] mb-2">98%</div>
            <div className="text-gray-700 dark:text-gray-300">Weiterempfehlung</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

