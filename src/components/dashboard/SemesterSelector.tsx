import { motion } from 'motion/react'
import type { Semester } from '../../types/study'

interface SemesterSelectorProps {
  selectedSemester: number
  onSelect: (semester: number) => void
  semesters: Semester[]
}

export function SemesterSelector({ selectedSemester, onSelect, semesters }: SemesterSelectorProps) {
  return (
    <div className="mb-8">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {semesters.map((semester) => {
          const isActive = semester.number === selectedSemester
          return (
            <motion.button
              key={semester.number}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(semester.number)}
              className={`flex-shrink-0 flex items-center gap-3 px-5 py-3.5 rounded-2xl font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-[#10b981]/30 hover:shadow-md'
              }`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                isActive
                  ? 'bg-white/20'
                  : 'bg-gray-100 dark:bg-gray-700'
              }`}>
                {semester.number}
              </span>
              <div className="text-left">
                <div className="text-sm font-bold leading-tight">{semester.title}</div>
                <div className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                  {semester.ects} ECTS
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
      {/* Description of selected semester */}
      <motion.p
        key={selectedSemester}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 text-gray-600 dark:text-gray-400 text-sm"
      >
        {semesters.find(s => s.number === selectedSemester)?.description}
      </motion.p>
    </div>
  )
}
