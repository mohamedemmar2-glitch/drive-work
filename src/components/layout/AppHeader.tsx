import { motion } from 'framer-motion'
import { Bike, ChartColumnIncreasing, GitBranch, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useWorkflowStore } from '@/store/workflowStore'

export function AppHeader() {
  const stages = useWorkflowStore((s) => s.stages)
  const setActiveView = useWorkflowStore((s) => s.setActiveView)
  const activeView = useWorkflowStore((s) => s.activeView)
  const completed = stages.filter((s) => s.status === 'completed').length
  const current = stages.find((s) => s.status === 'current')

  return (
    <header className="glass relative z-20 flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/40 sm:h-11 sm:w-11"
        >
          <Bike className="h-5 w-5 sm:h-6 sm:w-6" />
        </motion.div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-sm font-extrabold tracking-tight sm:text-lg">
              azzab moto
            </h1>
            <Badge variant="primary" className="hidden shrink-0 sm:inline-flex">
              <Sparkles className="ml-1 h-3 w-3" />
              سير العمل
            </Badge>
          </div>
          <p className="hidden truncate text-xs text-text-secondary sm:block">
            نظام إدارة مركز صيانة الموتوسيكلات
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div className="hidden items-center gap-2 rounded-xl border border-border bg-background/40 px-3 py-1.5 lg:flex">
          <GitBranch className="h-3.5 w-3.5 text-muted-fg" />
          <span className="text-xs text-text-secondary">
            {completed}/{stages.length}
          </span>
          {current && (
            <Badge variant="primary" className="max-w-[120px] truncate">
              {current.name}
            </Badge>
          )}
        </div>

        <Button
          variant={activeView === 'workflow' ? 'default' : 'secondary'}
          size="sm"
          onClick={() => setActiveView('workflow')}
          className="h-8 px-2.5 text-[11px] sm:h-9 sm:px-3 sm:text-sm"
        >
          سير العمل
        </Button>
        <Button
          variant={activeView === 'dashboard' ? 'default' : 'secondary'}
          size="sm"
          onClick={() => setActiveView('dashboard')}
          className="h-8 gap-1 px-2.5 text-[11px] sm:h-9 sm:gap-1.5 sm:px-3 sm:text-sm"
        >
          <ChartColumnIncreasing className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="hidden xs:inline sm:inline">المؤشرات</span>
        </Button>
      </div>
    </header>
  )
}
