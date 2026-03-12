import { motion } from 'motion/react'
import { Heart, MessageCircle } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

const galleryItems = [
  {
    title: 'Campus Festival',
    subtitle: 'Nachhaltigkeit meets Party',
    emoji: '🎉',
    likes: 342,
    comments: 28,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
  },
  {
    title: 'Projekt Night',
    subtitle: 'Studenten präsentieren',
    emoji: '💡',
    likes: 521,
    comments: 45,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
  },
  {
    title: 'Lab Life',
    subtitle: 'Forschung live',
    emoji: '🔬',
    likes: 289,
    comments: 19,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800',
  },
  {
    title: 'Green Tech Expo',
    subtitle: 'Innovation pur',
    emoji: '🌱',
    likes: 678,
    comments: 67,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
  },
  {
    title: 'Campus Garden',
    subtitle: 'Selbst angebaut',
    emoji: '🌿',
    likes: 456,
    comments: 34,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
  },
  {
    title: 'Study Session',
    subtitle: 'Gemeinsam lernen',
    emoji: '📚',
    likes: 234,
    comments: 12,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
  },
]

export function LifestyleGallery() {
  return (
    <section id="lifestyle" className="py-24 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Campus{' '}
            <span className="gradient-text">Lifestyle</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            So lebst du bei EnviroTech
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <h3 className="text-white font-bold text-xl mb-1">{item.title}</h3>
                  <p className="text-white/90 text-sm mb-4">{item.subtitle}</p>
                  <div className="flex items-center gap-4 text-white">
                    <div className="flex items-center gap-1">
                      <Heart className="w-5 h-5 fill-white" />
                      <span>{item.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-5 h-5" />
                      <span>{item.comments}</span>
                    </div>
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
          transition={{ delay: 0.7 }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-4 rounded-2xl border-2 border-[#10b981] text-[#10b981] font-semibold hover:bg-[#10b981] hover:text-white transition-all">
            Upload Content 📸
          </button>
        </motion.div>
      </div>
    </section>
  )
}

