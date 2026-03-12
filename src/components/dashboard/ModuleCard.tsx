import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown, FileText, BookOpen, FlaskConical, PenTool, Users, Map, GraduationCap, CheckCircle } from 'lucide-react'
import type { StudyModule, SubLectureType } from '../../types/study'
import { directionsMeta } from '../../data/studyData'

interface ModuleCardProps {
  module: StudyModule
  isExpanded: boolean
  onToggle: () => void
  index: number
}

const subLectureIcons: Record<SubLectureType, typeof BookOpen> = {
  Vorlesung: BookOpen,
  'Übung': PenTool,
  Praktikum: FlaskConical,
  Seminar: Users,
  Exkursion: Map,
  Tutorium: GraduationCap,
}

function getDirectionColor(direction: string): string {
  const meta = directionsMeta.find(d => d.direction === direction)
  return meta?.color ?? 'from-gray-400 to-gray-500'
}

export function ModuleCard({ module, isExpanded, onToggle, index }: ModuleCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`rounded-3xl bg-white dark:bg-gray-800 border transition-all duration-300 cursor-pointer ${
        isExpanded
          ? 'border-[#10b981]/30 shadow-xl'
          : 'border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg'
      }`}
      onClick={onToggle}
    >
      {/* Header - always visible */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
              {module.name}
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {module.directions.map((dir) => (
                <span
                  key={dir}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-white bg-gradient-to-r ${getDirectionColor(dir)}`}
                >
                  {dir}
                </span>
              ))}
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${
                module.moduleType === 'Pflicht' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                module.moduleType === 'Wahlpflicht' ? 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300' :
                module.moduleType === 'Ergänzung' ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300' :
                module.moduleType === 'Schlüsselqualifikation' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
                'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
              }`}>
                {module.moduleType}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white font-bold text-sm whitespace-nowrap">
              {module.ects} ECTS
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 pb-6 space-y-5 border-t border-gray-100 dark:border-gray-700 pt-5">
              {/* Exam Type + Praktikum/Übung Row */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                  <FileText className="w-4 h-4 text-[#10b981]" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{module.examType}</span>
                </div>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${
                  module.hasPraktikum
                    ? 'bg-emerald-50 dark:bg-emerald-900/20'
                    : 'bg-gray-50 dark:bg-gray-700/50'
                }`}>
                  <FlaskConical className={`w-4 h-4 ${module.hasPraktikum ? 'text-emerald-500' : 'text-gray-400'}`} />
                  <span className={`text-sm font-medium ${
                    module.hasPraktikum ? 'text-emerald-700 dark:text-emerald-300' : 'text-gray-400'
                  }`}>
                    Praktikum {module.hasPraktikum ? '✓' : '✗'}
                  </span>
                </div>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${
                  module.hasUebung
                    ? 'bg-blue-50 dark:bg-blue-900/20'
                    : 'bg-gray-50 dark:bg-gray-700/50'
                }`}>
                  <PenTool className={`w-4 h-4 ${module.hasUebung ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span className={`text-sm font-medium ${
                    module.hasUebung ? 'text-blue-700 dark:text-blue-300' : 'text-gray-400'
                  }`}>
                    Übung {module.hasUebung ? '✓' : '✗'}
                  </span>
                </div>
              </div>

              {/* Sub-Lectures */}
              {module.subLectures.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Lehrveranstaltungen
                  </h4>
                  <div className="space-y-2">
                    {module.subLectures.map((sl, i) => {
                      const Icon = subLectureIcons[sl.type] || BookOpen
                      return (
                        <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-700/30">
                          <Icon className="w-4 h-4 text-[#06b6d4] flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">{sl.name}</span>
                          {sl.sws > 0 && (
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-600 px-2 py-0.5 rounded-full">
                              {sl.sws} SWS
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Content Bullets */}
              <div>
                <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                  Inhalte
                </h4>
                <ul className="space-y-2">
                  {module.contentBullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#10b981] mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
