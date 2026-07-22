import { motion } from 'framer-motion'
import { workflowStages } from '@/data/mock/stages'
import { cn } from '@/lib/utils'
import { usePlaybackStore } from './playbackStore'
import { usePlaybackControls } from './PlaybackContext'

export function PlaybackTimeline() {
  const currentIndex = usePlaybackStore((s) => s.currentIndex)
  const status = usePlaybackStore((s) => s.status)
  const revealedUpTo = usePlaybackStore((s) => s.revealedUpTo)
  const presentationMode = usePlaybackStore((s) => s.presentationMode)
  const { jumpTo } = usePlaybackControls()

  return (
    <div
      className={cn(
        'glass absolute left-1/2 z-20 w-[min(96vw,920px)] -translate-x-1/2 rounded-2xl px-2 py-2 shadow-2xl sm:px-3 sm:py-2.5',
        presentationMode ? 'bottom-3 sm:bottom-4' : 'bottom-[3.75rem] sm:bottom-[4.5rem]',
      )}
    >
      <div className="mb-1.5 flex items-center justify-between px-1 sm:mb-2">
        <p className="text-[10px] font-bold text-muted-fg sm:text-[11px]">الخط الزمني</p>
        <p className="hidden text-[10px] text-muted-fg sm:block">انقر للانتقال</p>
      </div>
      <div className="flex gap-0.5 overflow-x-auto pb-1 sm:gap-1">
        {workflowStages.map((stage, index) => {
          const visual =
            status === 'idle' || revealedUpTo < 0
              ? 'upcoming'
              : index < currentIndex
                ? 'completed'
                : index === currentIndex
                  ? 'current'
                  : index <= revealedUpTo
                    ? 'upcoming'
                    : 'upcoming'

          return (
            <button
              key={stage.id}
              type="button"
              title={stage.name}
              onClick={() => jumpTo(index)}
              className="group flex min-w-[12px] flex-1 flex-col items-center gap-1 sm:min-w-[10px]"
            >
              <motion.span
                animate={{ scale: visual === 'current' ? 1.25 : 1 }}
                className={cn(
                  'h-2 w-full min-w-[8px] max-w-[24px] rounded-full transition sm:h-2.5 sm:max-w-[28px]',
                  visual === 'completed' && 'bg-success shadow-sm shadow-success/40',
                  visual === 'current' && 'animate-pulse bg-primary shadow-md shadow-primary/50',
                  visual === 'upcoming' && 'bg-muted/60 group-hover:bg-muted',
                  index > revealedUpTo && revealedUpTo >= 0 && 'opacity-35',
                )}
              />
              <span
                className={cn(
                  'hidden truncate text-[9px] font-medium md:block',
                  visual === 'current' ? 'text-primary-glow' : 'text-muted-fg',
                )}
              >
                {stage.number}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
