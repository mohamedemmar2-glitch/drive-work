import { memo, useCallback } from 'react'
import {
  EdgeLabelRenderer,
  getStraightPath,
  type EdgeProps,
} from '@xyflow/react'
import { motion, AnimatePresence } from 'framer-motion'
import type { WorkflowOperation } from '@/types'
import { workflowStages } from '@/data/mock/stages'
import { useWorkflowStore } from '@/store/workflowStore'
import { usePlaybackStore } from '../playback/playbackStore'
import { cn } from '@/lib/utils'
import { SPEED_MS } from '../playback/types'

export type OperationEdgeData = {
  operation: WorkflowOperation
}

function OperationEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  data,
}: EdgeProps) {
  const openDialog = useWorkflowStore((s) => s.openDialog)
  const operation = (data as OperationEdgeData | undefined)?.operation
  const sourceIdx = operation
    ? workflowStages.findIndex((st) => st.id === operation.sourceStageId)
    : -1

  const isActive = usePlaybackStore((s) => s.activeEdgeId === id)
  const badgeActive = usePlaybackStore((s) => s.badgeActive && s.activeEdgeId === id)
  const speed = usePlaybackStore((s) => s.speed)

  /** Keep arrow visible once drawn — never hide again */
  const isVisible = usePlaybackStore(
    (s) => s.activeEdgeId === id || (sourceIdx >= 0 && s.revealedUpTo > sourceIdx),
  )

  const edgeCompleted = usePlaybackStore(
    (s) => sourceIdx >= 0 && s.revealedUpTo > sourceIdx && s.activeEdgeId !== id,
  )

  const [edgePath, labelX, labelY] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  })

  const onBadgeClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (operation) openDialog(operation.id)
    },
    [openDialog, operation],
  )

  if (!isVisible) return null

  const stroke = isActive ? '#FF5252' : edgeCompleted ? '#22C55E' : '#D32F2F'
  const markerId = `arrow-${id.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const duration = SPEED_MS[speed].edgeAnim / 1000

  return (
    <>
      <defs>
        <marker
          id={markerId}
          markerWidth="16"
          markerHeight="16"
          refX="14"
          refY="8"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path d="M0,0 L16,8 L0,16 Z" fill={stroke} />
        </marker>
      </defs>

      {isActive && (
        <motion.path
          d={edgePath}
          fill="none"
          stroke={stroke}
          strokeWidth={10}
          strokeOpacity={0.28}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration, ease: 'easeOut' }}
        />
      )}

      {/* Straight arrow — stays drawn and visible */}
      <motion.path
        d={edgePath}
        fill="none"
        stroke={stroke}
        strokeWidth={isActive ? 4 : 3}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
        initial={isActive ? { pathLength: 0, opacity: 1 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={isActive ? { duration, ease: 'easeOut' } : { duration: 0.15 }}
        style={{
          filter: isActive
            ? 'drop-shadow(0 0 8px rgba(255,82,82,0.9))'
            : edgeCompleted
              ? 'drop-shadow(0 0 4px rgba(34,197,94,0.45))'
              : undefined,
        }}
      />

      {isActive && (
        <path
          d={edgePath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={2}
          strokeLinecap="round"
          className="playback-edge-light"
          style={{ opacity: 0.9 }}
        />
      )}

      <EdgeLabelRenderer>
        <AnimatePresence>
          {(isActive || edgeCompleted) && (
            <div
              className="nodrag nopan pointer-events-auto absolute"
              style={{
                // Sit above the straight line so nodes never cover the badge
                transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY - 28}px)`,
                zIndex: 1000,
              }}
            >
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.55, y: 8 }}
                animate={{
                  opacity: 1,
                  scale: badgeActive ? 1.15 : isActive ? 1.08 : 1,
                  y: 0,
                }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 20,
                  delay: isActive ? duration * 0.4 : 0,
                }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBadgeClick}
                className={cn(
                  'max-w-[150px] cursor-pointer rounded-full border bg-card px-3 py-1.5 text-[11px] font-bold text-text shadow-xl backdrop-blur-md sm:max-w-[170px]',
                  badgeActive || isActive
                    ? 'border-primary bg-primary/30 text-primary-glow shadow-primary/40 glow-red'
                    : 'border-success/50 bg-card text-success-glow shadow-success/25',
                )}
                title="عرض تفاصيل العملية"
              >
                <span className="line-clamp-2 text-center leading-snug">
                  {operation?.name ?? 'عملية'}
                </span>
              </motion.button>
            </div>
          )}
        </AnimatePresence>
      </EdgeLabelRenderer>
    </>
  )
}

export const OperationEdge = memo(OperationEdgeComponent)
