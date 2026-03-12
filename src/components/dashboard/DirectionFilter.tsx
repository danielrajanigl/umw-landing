import { motion } from 'motion/react'
import { X } from 'lucide-react'
import type { StudyDirection } from '../../types/study'
import { directionsMeta } from '../../data/studyData'

interface DirectionFilterProps {
  activeDirections: Set<StudyDirection>
  onToggleDirection: (direction: StudyDirection) => void
  onReset: () => void
}

export function DirectionFilter({ activeDirections, onToggleDirection, onReset }: DirectionFilterProps) {
  const hasActiveFilter = activeDirections.size > 0

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Studienrichtung filtern
        </h3>
        {hasActiveFilter && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onReset}
            className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <X className="w-3 h-3" />
            Alle anzeigen
          </motion.button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {directionsMeta.map(({ direction, color }) => {
          const isActive = activeDirections.has(direction)
          return (
            <motion.button
              key={direction}
              whileTap={{ scale: 0.95 }}
              onClick={() => onToggleDirection(direction)}
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                isActive
                  ? `bg-gradient-to-r ${color} text-white shadow-md`
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                isActive ? 'bg-white/60' : `bg-gradient-to-r ${color}`
              }`} />
              {direction}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
