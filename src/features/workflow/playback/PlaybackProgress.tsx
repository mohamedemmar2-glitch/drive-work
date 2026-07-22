import { motion } from 'framer-motion'
import { workflowStages } from '@/data/mock/stages'
import { usePlaybackStore } from './playbackStore'

export function PlaybackProgress() {
  const currentIndex = usePlaybackStore((s) => s.currentIndex)
  const status = usePlaybackStore((s) => s.status)
  const total = workflowStages.length
  const stage = workflowStages[currentIndex]
  const displayPercent =
    status === 'completed' ? 100 : Math.round((currentIndex / Math.max(total - 1, 1)) * 100)

  if (status === 'idle') return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        glass absolute z-20 rounded-2xl p-3 shadow-2xl
        left-2 right-2 top-[auto] bottom-[9.5rem]
        sm:bottom-auto sm:left-auto sm:right-4 sm:top-4 sm:w-[min(100%-2rem,280px)] sm:p-4
      "
    >
      <p className="text-[11px] font-semibold text-muted-fg">المرحلة الحالية</p>
      <p className="mt-0.5 truncate text-sm font-extrabold text-text sm:text-base">
        {stage?.name ?? '—'}
      </p>
      <p className="mt-1.5 text-xs text-text-secondary">
        رقم المرحلة:{' '}
        <span className="font-bold text-primary-glow">
          {currentIndex + 1} من {total}
        </span>
      </p>

      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10 sm:h-2.5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-l from-primary to-primary-glow"
          initial={false}
          animate={{ width: `${displayPercent}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <p className="mt-1 text-left text-[11px] font-bold text-text-secondary">{displayPercent}%</p>
    </motion.div>
  )
}
