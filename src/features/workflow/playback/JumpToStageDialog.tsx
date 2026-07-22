import { workflowStages } from '@/data/mock/stages'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { usePlaybackStore } from './playbackStore'
import { usePlaybackControls } from './PlaybackContext'

export function JumpToStageDialog() {
  const open = usePlaybackStore((s) => s.showJumpPicker)
  const setShowJumpPicker = usePlaybackStore((s) => s.setShowJumpPicker)
  const currentIndex = usePlaybackStore((s) => s.currentIndex)
  const { jumpTo } = usePlaybackControls()

  return (
    <Dialog open={open} onOpenChange={(v) => setShowJumpPicker(v)}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>الانتقال إلى مرحلة معينة</DialogTitle>
          <DialogDescription>اختر المرحلة للانتقال إليها مباشرة في سير العمل.</DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[50vh] px-6">
          <div className="space-y-1.5 pb-4">
            {workflowStages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => jumpTo(index)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-right transition hover:bg-white/5 ${
                  index === currentIndex
                    ? 'border-primary/50 bg-primary/10'
                    : 'border-border bg-background/40'
                }`}
              >
                <span className="text-sm font-semibold text-text">{stage.name}</span>
                <span className="text-xs text-muted-fg">المرحلة {stage.number}</span>
              </button>
            ))}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setShowJumpPicker(false)}>
            إلغاء
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
