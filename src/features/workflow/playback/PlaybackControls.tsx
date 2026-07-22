import { useState, type ReactNode } from 'react'
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Zap,
  Square,
  Crosshair,
  Gauge,
  Presentation,
  PanelRightOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { usePlaybackStore } from '../playback/playbackStore'
import { usePlaybackControls } from '../playback/PlaybackContext'
import type { PlaybackMode, PlaybackSpeed } from '../playback/types'

const SPEEDS: { id: PlaybackSpeed; label: string }[] = [
  { id: 'slow', label: 'بطيء' },
  { id: 'normal', label: 'متوسط' },
  { id: 'fast', label: 'سريع' },
]

const MODES: { id: PlaybackMode; label: string }[] = [
  { id: 'manual', label: 'يدوي' },
  { id: 'automatic', label: 'تلقائي' },
  { id: 'continuous', label: 'مستمر' },
  { id: 'presentation', label: 'عرض' },
]

export function PlaybackControls() {
  const controls = usePlaybackControls()
  const status = usePlaybackStore((s) => s.status)
  const speed = usePlaybackStore((s) => s.speed)
  const mode = usePlaybackStore((s) => s.mode)
  const setSpeed = usePlaybackStore((s) => s.setSpeed)
  const setMode = usePlaybackStore((s) => s.setMode)
  const setShowJumpPicker = usePlaybackStore((s) => s.setShowJumpPicker)
  const autoDrawerEnabled = usePlaybackStore((s) => s.autoDrawerEnabled)
  const toggleAutoDrawerEnabled = usePlaybackStore((s) => s.toggleAutoDrawerEnabled)
  const presentationMode = usePlaybackStore((s) => s.presentationMode)
  const [expanded, setExpanded] = useState(false)

  const isPlaying = status === 'playing'
  const isPaused = status === 'paused'

  return (
    <div
      className={cn(
        'glass absolute z-30 flex flex-col gap-2 rounded-2xl p-2.5 shadow-2xl',
        'left-2 right-2 top-2 max-h-[min(70vh,520px)] overflow-y-auto sm:left-4 sm:right-auto sm:top-4 sm:max-w-[min(100%-2rem,400px)] sm:p-3',
        presentationMode && 'opacity-95',
      )}
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <p className="text-xs font-bold text-text">مشغّل azzab moto</p>
        <div className="flex items-center gap-1.5">
          {presentationMode && (
            <button
              type="button"
              onClick={() => setMode('automatic')}
              className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-text-secondary hover:bg-white/15"
            >
              إنهاء العرض
            </button>
          )}
          <Badge
            variant={
              isPlaying ? 'primary' : isPaused ? 'outline' : status === 'completed' ? 'success' : 'muted'
            }
          >
            {isPlaying ? 'يعمل' : isPaused ? 'إيقاف' : status === 'completed' ? 'مكتمل' : 'جاهز'}
          </Badge>
          <button
            type="button"
            className="rounded-lg p-1 text-muted-fg hover:bg-white/10 sm:hidden"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'طي القائمة' : 'توسيع القائمة'}
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {status === 'idle' || status === 'completed' ? (
          <Ctrl label="بدء التشغيل" onClick={controls.start} primary>
            <Play className="h-3.5 w-3.5" />
          </Ctrl>
        ) : isPaused ? (
          <Ctrl label="استكمال" onClick={controls.resume} primary>
            <Play className="h-3.5 w-3.5" />
          </Ctrl>
        ) : (
          <Ctrl label="إيقاف مؤقت" onClick={controls.pause}>
            <Pause className="h-3.5 w-3.5" />
          </Ctrl>
        )}

        <Ctrl label="التالي" onClick={controls.nextStep}>
          <SkipForward className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl label="السابق" onClick={controls.prevStep}>
          <SkipBack className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl label="إعادة" onClick={controls.restart}>
          <RotateCcw className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl label="تلقائي" onClick={controls.enableAutoPlay}>
          <Zap className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl label="إيقاف" onClick={controls.stop}>
          <Square className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl label="انتقال" onClick={() => setShowJumpPicker(true)}>
          <Crosshair className="h-3.5 w-3.5" />
        </Ctrl>
        <Ctrl
          label="درج"
          onClick={toggleAutoDrawerEnabled}
          active={autoDrawerEnabled}
        >
          <PanelRightOpen className="h-3.5 w-3.5" />
        </Ctrl>
      </div>

      <div className={cn('space-y-2', !expanded && 'hidden sm:block')}>
        <div className="rounded-xl border border-border/80 bg-background/40 p-2">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-muted-fg">
            <Gauge className="h-3.5 w-3.5" />
            سرعة التشغيل
          </div>
          <div className="flex gap-1">
            {SPEEDS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpeed(s.id)}
                className={cn(
                  'flex-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition',
                  speed === s.id
                    ? 'bg-primary text-white shadow-md shadow-primary/30'
                    : 'bg-white/5 text-text-secondary hover:bg-white/10',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border/80 bg-background/40 p-2">
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-muted-fg">
            <Presentation className="h-3.5 w-3.5" />
            وضع التشغيل
          </div>
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id)
                  if (m.id === 'presentation' || m.id === 'automatic' || m.id === 'continuous') {
                    if (status === 'idle') controls.start()
                  }
                }}
                className={cn(
                  'rounded-lg px-2 py-1.5 text-[11px] font-bold transition',
                  mode === m.id
                    ? 'bg-primary/20 text-primary-glow ring-1 ring-primary/50'
                    : 'bg-white/5 text-text-secondary hover:bg-white/10',
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Ctrl({
  children,
  label,
  onClick,
  primary,
  active,
}: {
  children: ReactNode
  label: string
  onClick: () => void
  primary?: boolean
  active?: boolean
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={primary ? 'default' : 'secondary'}
      onClick={onClick}
      title={label}
      className={cn(
        'h-8 gap-1 rounded-xl px-2 text-[10px] sm:gap-1.5 sm:px-2.5 sm:text-[11px]',
        active && !primary && 'bg-primary/20 text-primary-glow',
      )}
    >
      {children}
      <span>{label}</span>
    </Button>
  )
}
