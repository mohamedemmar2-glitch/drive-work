import { AppHeader } from '@/components/layout/AppHeader'
import { DashboardGate } from '@/features/dashboard/DashboardPreview'
import { WorkflowCanvas } from '@/features/workflow/components/WorkflowCanvas'
import { OperationDialog } from '@/features/workflow/dialogs/OperationDialog'
import { StageDrawer } from '@/features/workflow/drawers/StageDrawer'
import { useWorkflowStore } from '@/store/workflowStore'
import { usePlaybackStore } from '@/features/workflow/playback/playbackStore'

export default function App() {
  const activeView = useWorkflowStore((s) => s.activeView)
  const presentationMode = usePlaybackStore((s) => s.presentationMode)

  return (
    <div className="flex h-full flex-col overflow-hidden bg-background text-text" dir="rtl">
      {!presentationMode && <AppHeader />}
      <main className="relative min-h-0 flex-1">
        <WorkflowCanvas />
        {activeView === 'dashboard' && !presentationMode && <DashboardGate />}
      </main>
      {!presentationMode && <StageDrawer />}
      <OperationDialog />
    </div>
  )
}
