import { Play } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { usePlaybackStore } from './playbackStore'
import { usePlaybackControls } from './PlaybackContext'

export function EmptyCanvasHint() {
  const revealedUpTo = usePlaybackStore((s) => s.revealedUpTo)
  const status = usePlaybackStore((s) => s.status)
  const { start } = usePlaybackControls()

  const show = revealedUpTo < 0 && status === 'idle'

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-3"
        >
          <div className="glass pointer-events-auto w-full max-w-md rounded-3xl border border-primary/25 p-5 text-center shadow-2xl sm:p-8">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/20 text-primary-glow sm:mb-4 sm:h-14 sm:w-14">
              <Play className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <p className="mb-1 text-xs font-bold text-primary-glow">azzab moto</p>
            <h2 className="text-base font-extrabold text-text sm:text-lg">
              رسم سير العمل خطوة بخطوة
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
              اضغط «بدء التشغيل» لتظهر المراحل واحدًا تلو الآخر مع الأسهم المستقيمة بينها.
            </p>
            <Button onClick={start} className="mt-4 gap-2 sm:mt-5" size="lg">
              <Play className="h-4 w-4" />
              بدء التشغيل
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
