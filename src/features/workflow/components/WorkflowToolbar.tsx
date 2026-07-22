import {
  Maximize2,
  Minimize2,
  Focus,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
  Keyboard,
  ChartColumnIncreasing,
} from 'lucide-react'
import { useReactFlow } from '@xyflow/react'
import { Button } from '@/components/ui/button'
import { useWorkflowStore } from '@/store/workflowStore'
import { cn } from '@/lib/utils'

interface WorkflowToolbarProps {
  onFitView: () => void
  onAutoLayout: () => void
  containerRef: React.RefObject<HTMLDivElement | null>
}

export function WorkflowToolbar({ onFitView, onAutoLayout, containerRef }: WorkflowToolbarProps) {
  const { zoomIn, zoomOut } = useReactFlow()
  const isFullscreen = useWorkflowStore((s) => s.isFullscreen)
  const setFullscreen = useWorkflowStore((s) => s.setFullscreen)
  const setActiveView = useWorkflowStore((s) => s.setActiveView)
  const activeView = useWorkflowStore((s) => s.activeView)

  const toggleFullscreen = async () => {
    const el = containerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      await el.requestFullscreen()
      setFullscreen(true)
    } else {
      await document.exitFullscreen()
      setFullscreen(false)
    }
  }

  return (
    <div className="glass absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-2xl px-1.5 py-1 shadow-2xl sm:bottom-5 sm:gap-1 sm:px-2 sm:py-1.5">
      <ToolBtn title="تكبير" onClick={() => zoomIn({ duration: 300 })}>
        <ZoomIn className="h-4 w-4" />
      </ToolBtn>
      <ToolBtn title="تصغير" onClick={() => zoomOut({ duration: 300 })}>
        <ZoomOut className="h-4 w-4" />
      </ToolBtn>
      <ToolBtn title="ملائمة العرض" onClick={onFitView}>
        <Focus className="h-4 w-4" />
      </ToolBtn>
      <ToolBtn title="ترتيب تلقائي" onClick={onAutoLayout}>
        <LayoutGrid className="h-4 w-4" />
      </ToolBtn>
      <ToolBtn title={isFullscreen ? 'خروج من ملء الشاشة' : 'ملء الشاشة'} onClick={toggleFullscreen}>
        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </ToolBtn>
      <div className="mx-1 h-6 w-px bg-border" />
      <ToolBtn
        title="لوحة المؤشرات"
        onClick={() => setActiveView(activeView === 'dashboard' ? 'workflow' : 'dashboard')}
        active={activeView === 'dashboard'}
      >
        <ChartColumnIncreasing className="h-4 w-4" />
      </ToolBtn>
      <ToolBtn title="التنقل بلوحة المفاتيح: الأسهم / + / - / F">
        <Keyboard className="h-4 w-4" />
      </ToolBtn>
    </div>
  )
}

function ToolBtn({
  children,
  title,
  onClick,
  active,
}: {
  children: React.ReactNode
  title: string
  onClick?: () => void
  active?: boolean
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      title={title}
      onClick={onClick}
      className={cn('h-8 w-8 rounded-xl sm:h-9 sm:w-9', active && 'bg-primary/20 text-primary-glow')}
    >
      {children}
    </Button>
  )
}
