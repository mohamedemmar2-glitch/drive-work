import { create } from 'zustand'
import type { WorkflowOperation, WorkflowStage } from '@/types'
import { workflowOperations } from '@/data/mock/operations'
import { workflowStages } from '@/data/mock/stages'

interface WorkflowState {
  stages: WorkflowStage[]
  operations: WorkflowOperation[]
  selectedStageId: string | null
  selectedOperationId: string | null
  isDrawerOpen: boolean
  isDialogOpen: boolean
  isDashboardOpen: boolean
  isFullscreen: boolean
  activeView: 'workflow' | 'dashboard'
  setSelectedStage: (id: string | null) => void
  setSelectedOperation: (id: string | null) => void
  openDrawer: (stageId: string) => void
  closeDrawer: () => void
  openDialog: (operationId: string) => void
  closeDialog: () => void
  toggleDashboard: () => void
  setActiveView: (view: 'workflow' | 'dashboard') => void
  setFullscreen: (value: boolean) => void
  goToNextStage: () => void
  getSelectedStage: () => WorkflowStage | null
  getSelectedOperation: () => WorkflowOperation | null
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  stages: workflowStages,
  operations: workflowOperations,
  selectedStageId: null,
  selectedOperationId: null,
  isDrawerOpen: false,
  isDialogOpen: false,
  isDashboardOpen: false,
  isFullscreen: false,
  activeView: 'workflow',

  setSelectedStage: (id) => set({ selectedStageId: id }),
  setSelectedOperation: (id) => set({ selectedOperationId: id }),

  openDrawer: (stageId) =>
    set({
      selectedStageId: stageId,
      isDrawerOpen: true,
      isDialogOpen: false,
    }),

  closeDrawer: () => set({ isDrawerOpen: false }),

  openDialog: (operationId) =>
    set({
      selectedOperationId: operationId,
      isDialogOpen: true,
    }),

  closeDialog: () => set({ isDialogOpen: false }),

  toggleDashboard: () =>
    set((state) => ({
      isDashboardOpen: !state.isDashboardOpen,
      activeView: !state.isDashboardOpen ? 'dashboard' : 'workflow',
    })),

  setActiveView: (view) =>
    set({
      activeView: view,
      isDashboardOpen: view === 'dashboard',
    }),

  setFullscreen: (value) => set({ isFullscreen: value }),

  goToNextStage: () => {
    const { selectedOperationId, operations, openDrawer, closeDialog } = get()
    const op = operations.find((o) => o.id === selectedOperationId)
    if (!op) return
    closeDialog()
    openDrawer(op.nextStageId)
  },

  getSelectedStage: () => {
    const { selectedStageId, stages } = get()
    return stages.find((s) => s.id === selectedStageId) ?? null
  },

  getSelectedOperation: () => {
    const { selectedOperationId, operations } = get()
    return operations.find((o) => o.id === selectedOperationId) ?? null
  },
}))
