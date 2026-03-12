import { AnimatePresence } from 'motion/react'
import { SearchX } from 'lucide-react'
import type { StudyModule } from '../../types/study'
import { ModuleCard } from './ModuleCard'

interface ModuleGridProps {
  modules: StudyModule[]
  expandedModuleId: string | null
  onToggleExpand: (moduleId: string) => void
}

export function ModuleGrid({ modules, expandedModuleId, onToggleExpand }: ModuleGridProps) {
  if (modules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <SearchX className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-4" />
        <p className="text-lg font-medium text-gray-500 dark:text-gray-400">
          Keine Module gefunden
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Versuche einen anderen Filter oder ein anderes Semester.
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <AnimatePresence mode="popLayout">
        {modules.map((module, index) => (
          <ModuleCard
            key={module.id}
            module={module}
            isExpanded={expandedModuleId === module.id}
            onToggle={() => onToggleExpand(module.id)}
            index={index}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
