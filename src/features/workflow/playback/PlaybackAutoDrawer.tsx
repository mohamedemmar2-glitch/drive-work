import { AnimatePresence, motion } from 'framer-motion'
import { workflowStages } from '@/data/mock/stages'
import { getIcon } from '@/lib/icons'
import { Badge } from '@/components/ui/badge'
import { usePlaybackStore } from './playbackStore'

export function PlaybackAutoDrawer() {
  const open = usePlaybackStore((s) => s.isAutoDrawerOpen)
  const currentIndex = usePlaybackStore((s) => s.currentIndex)
  const stage = workflowStages[currentIndex]
  const Icon = stage ? getIcon(stage.icon) : null

  return (
    <AnimatePresence>
      {open && stage && (
        <motion.aside
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 40, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="glass absolute bottom-28 left-2 right-2 z-30 w-auto max-w-none rounded-2xl border border-primary/30 p-3 shadow-2xl sm:bottom-36 sm:left-auto sm:right-4 sm:w-[min(100%-2rem,300px)] sm:p-4"
        >
          <div className="mb-3 flex items-center gap-2">
            {Icon && (
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary-glow">
                <Icon className="h-5 w-5" />
              </div>
            )}
            <div>
              <p className="text-[10px] text-muted-fg">المرحلة {stage.number}</p>
              <h3 className="text-sm font-extrabold text-text">{stage.name}</h3>
            </div>
          </div>

          <Field label="الوصف" value={stage.shortDescription} />
          <Field label="المسؤول" value={stage.responsible} />
          <Field label="الهدف" value={stage.goal} />

          <div className="mt-2">
            <p className="mb-1 text-[10px] font-semibold text-muted-fg">أهم البيانات</p>
            <div className="flex flex-wrap gap-1">
              {stage.dataUsed.slice(0, 5).map((d) => (
                <Badge key={d} variant="outline" className="text-[10px]">
                  {d}
                </Badge>
              ))}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-2">
      <p className="text-[10px] font-semibold text-muted-fg">{label}</p>
      <p className="text-xs leading-relaxed text-text-secondary">{value}</p>
    </div>
  )
}
