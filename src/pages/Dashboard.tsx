import { useState, useMemo, useCallback } from 'react'
import { motion } from 'motion/react'
import { GraduationCap, BookOpen } from 'lucide-react'
import { SEO } from '../components/SEO'
import { SemesterSelector } from '../components/dashboard/SemesterSelector'
import { DirectionFilter } from '../components/dashboard/DirectionFilter'
import { ModuleGrid } from '../components/dashboard/ModuleGrid'
import { semesters, modules } from '../data/studyData'
import type { StudyDirection } from '../types/study'

export function Dashboard() {
  const [selectedSemester, setSelectedSemester] = useState<number>(1)
  const [activeDirections, setActiveDirections] = useState<Set<StudyDirection>>(new Set())
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null)

  const filteredModules = useMemo(() =>
    modules.filter(m => {
      const semesterMatch = m.semester === selectedSemester
      const directionMatch = activeDirections.size === 0 ||
        m.directions.some(d => activeDirections.has(d))
      return semesterMatch && directionMatch
    }),
    [selectedSemester, activeDirections]
  )

  const handleSemesterSelect = useCallback((semester: number) => {
    setSelectedSemester(semester)
    setExpandedModuleId(null)
  }, [])

  const handleToggleDirection = useCallback((direction: StudyDirection) => {
    setActiveDirections(prev => {
      const next = new Set(prev)
      if (next.has(direction)) {
        next.delete(direction)
      } else {
        next.add(direction)
      }
      return next
    })
    setExpandedModuleId(null)
  }, [])

  const handleResetDirections = useCallback(() => {
    setActiveDirections(new Set())
    setExpandedModuleId(null)
  }, [])

  const handleToggleExpand = useCallback((moduleId: string) => {
    setExpandedModuleId(prev => prev === moduleId ? null : moduleId)
  }, [])

  const currentSemester = semesters.find(s => s.number === selectedSemester)

  return (
    <>
      <SEO
        title="Studienweg | B.Sc. Umweltschutztechnik"
        description="Interaktiver Studienplan für den Bachelor Umweltschutztechnik an der Universität Stuttgart. Erkunde Module, Vorlesungen und Studienrichtungen."
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#10b981]/5 via-transparent to-[#06b6d4]/5" />
        <div className="container mx-auto max-w-6xl relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10b981]/10 text-[#10b981] text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              B.Sc. Umweltschutztechnik · 180 ECTS · 6 Semester
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Dein{' '}
              <span className="gradient-text">Studienweg</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Erkunde den Studienverlauf, entdecke Module und finde deinen Schwerpunkt.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="px-6 pb-24">
        <div className="container mx-auto max-w-6xl">
          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4 mb-8 p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <BookOpen className="w-4 h-4 text-[#10b981]" />
              <span className="font-medium">{filteredModules.length} Module</span>
              <span>in Semester {selectedSemester}</span>
            </div>
            {currentSemester && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
                <span>{currentSemester.ects} ECTS</span>
              </div>
            )}
            {activeDirections.size > 0 && (
              <div className="flex items-center gap-2 text-sm text-[#10b981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                <span>{activeDirections.size} Filter aktiv</span>
              </div>
            )}
          </motion.div>

          {/* Semester Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <SemesterSelector
              selectedSemester={selectedSemester}
              onSelect={handleSemesterSelect}
              semesters={semesters}
            />
          </motion.div>

          {/* Direction Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <DirectionFilter
              activeDirections={activeDirections}
              onToggleDirection={handleToggleDirection}
              onReset={handleResetDirections}
            />
          </motion.div>

          {/* Module Grid */}
          <ModuleGrid
            modules={filteredModules}
            expandedModuleId={expandedModuleId}
            onToggleExpand={handleToggleExpand}
          />
        </div>
      </section>
    </>
  )
}
