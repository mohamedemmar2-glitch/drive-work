import { memo } from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { motion, AnimatePresence } from 'framer-motion'
import type { WorkflowStage } from '@/types'
import { getIcon } from '@/lib/icons'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { usePlaybackStore } from '../playback/playbackStore'
import { workflowStages } from '@/data/mock/stages'

export type StageNodeData = {
  stage: WorkflowStage
}

function statusLabel(status: 'completed' | 'current' | 'upcoming') {
  if (status === 'completed') return 'مكتملة'
  if (status === 'current') return 'الحالية'
  return 'قادمة'
}

function StageNodeComponent({ data, selected }: NodeProps) {
  const stage = (data as StageNodeData).stage
  const Icon = getIcon(stage.icon)
  const index = workflowStages.findIndex((s) => s.id === stage.id)

  const isRevealed = usePlaybackStore((s) => s.revealedUpTo >= index)
  const visualStatus = usePlaybackStore((s) => {
    if (s.revealedUpTo < 0) return 'upcoming' as const
    if (index < s.currentIndex) return 'completed' as const
    if (index === s.currentIndex) return 'current' as const
    return 'upcoming' as const
  })
  const isPlaybackCurrent = usePlaybackStore(
    (s) => s.status !== 'idle' && s.currentIndex === index && s.revealedUpTo >= index,
  )

  return (
    <div className="relative h-[160px] w-[280px]">
      <Handle
        type="target"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !border-2 !border-card !bg-primary"
        style={{ opacity: isRevealed ? 1 : 0 }}
      />
      <Handle
        type="source"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !border-2 !border-card !bg-primary"
        style={{ opacity: isRevealed ? 1 : 0 }}
      />

      <AnimatePresence>
        {isRevealed && (
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, scale: 0.55, y: 18 }}
            animate={{
              opacity: 1,
              scale: isPlaybackCurrent ? 1.06 : 1,
              y: 0,
            }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className={cn(
              'group absolute inset-0 cursor-pointer rounded-2xl border bg-card p-4 text-right shadow-xl',
              visualStatus === 'current' && 'border-primary animate-pulse-glow',
              visualStatus === 'completed' && 'border-success/50 glow-green',
              visualStatus === 'upcoming' && 'border-border',
              selected && 'ring-2 ring-primary/70',
            )}
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-40"
              style={{
                background: `linear-gradient(135deg, ${stage.color}22 0%, transparent 55%)`,
              }}
            />

            <div className="relative flex items-start gap-3">
              <div
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10',
                  visualStatus === 'current' && 'bg-primary/20 text-primary-glow',
                  visualStatus === 'completed' && 'bg-success/15 text-success-glow',
                  visualStatus === 'upcoming' && 'bg-white/5 text-muted-fg',
                )}
              >
                <Icon className="h-6 w-6" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      visualStatus === 'completed'
                        ? 'success'
                        : visualStatus === 'current'
                          ? 'primary'
                          : 'muted'
                    }
                  >
                    {statusLabel(visualStatus)}
                  </Badge>
                  <span className="text-[11px] font-medium text-muted-fg">
                    المرحلة {stage.number}
                  </span>
                </div>
                <h3 className="truncate text-base font-bold text-text">{stage.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-secondary">
                  {stage.shortDescription}
                </p>
              </div>
            </div>

            <div
              className={cn(
                'absolute -bottom-px left-6 right-6 h-0.5 rounded-full opacity-80',
                visualStatus === 'current' && 'bg-primary',
                visualStatus === 'completed' && 'bg-success',
                visualStatus === 'upcoming' && 'bg-border-light',
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export const StageNode = memo(StageNodeComponent)
