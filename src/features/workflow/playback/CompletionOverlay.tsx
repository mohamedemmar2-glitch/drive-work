import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PartyPopper, RotateCcw, Crosshair, ListTree } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useWorkflowStore } from '@/store/workflowStore'
import { workflowStages } from '@/data/mock/stages'
import { usePlaybackStore } from './playbackStore'
import { usePlaybackControls } from './PlaybackContext'

export function CompletionOverlay() {
  const show = usePlaybackStore((s) => s.showCompletion)
  const setShowCompletion = usePlaybackStore((s) => s.setShowCompletion)
  const setShowJumpPicker = usePlaybackStore((s) => s.setShowJumpPicker)
  const openDrawer = useWorkflowStore((s) => s.openDrawer)
  const { restart } = usePlaybackControls()
  const [pieces, setPieces] = useState<Array<{ id: number; left: number; delay: number; color: string }>>([])

  useEffect(() => {
    if (!show) return
    const colors = ['#D32F2F', '#22C55E', '#FF7043', '#F59E0B', '#4ADE80', '#FF5252']
    setPieces(
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        color: colors[i % colors.length]!,
      })),
    )
  }, [show])

  const last = useMemo(() => workflowStages[workflowStages.length - 1], [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/55 backdrop-blur-sm"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {pieces.map((p) => (
              <motion.span
                key={p.id}
                initial={{ y: -20, opacity: 1, rotate: 0 }}
                animate={{ y: '110vh', opacity: 0.2, rotate: 360 }}
                transition={{ duration: 2.4 + p.delay, ease: 'easeOut', delay: p.delay }}
                className="absolute top-0 h-2.5 w-2.5 rounded-sm"
                style={{ left: `${p.left}%`, background: p.color }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass relative mx-4 w-[min(100%,420px)] rounded-3xl border border-success/40 p-6 text-center shadow-2xl glow-green"
          >
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/20 text-success-glow">
              <PartyPopper className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-extrabold text-text">اكتملت دورة العمل بنجاح</h2>
            <p className="mt-2 text-sm text-text-secondary">
              تم استعراض جميع مراحل سير العمل من البداية حتى النهاية.
            </p>

            <div className="mt-5 flex flex-col gap-2">
              <Button onClick={restart} className="w-full gap-2">
                <RotateCcw className="h-4 w-4" />
                إعادة التشغيل
              </Button>
              <Button
                variant="secondary"
                className="w-full gap-2"
                onClick={() => {
                  setShowCompletion(false)
                  setShowJumpPicker(true)
                }}
              >
                <Crosshair className="h-4 w-4" />
                الانتقال إلى مرحلة معينة
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => {
                  setShowCompletion(false)
                  if (last) openDrawer(last.id)
                }}
              >
                <ListTree className="h-4 w-4" />
                عرض جميع التفاصيل
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
