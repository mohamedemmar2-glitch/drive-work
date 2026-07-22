import { workflowOperations } from '@/data/mock/operations'
import { workflowStages, stagesById } from '@/data/mock/stages'
import {
  dashboardKpis,
  dbTables,
  inspectionSections,
  inventoryActions,
  invoiceMock,
  monthlyComparison,
  revenueComparison,
  stockAlerts,
  technicianPerformance,
  topFaults,
  topParts,
  workOrderMock,
} from '@/data/mock/modules'
import type { WorkflowOperation } from '@/types'

/** Mock repository pattern — swap with Laravel API clients later */
export const workflowRepository = {
  getStages: async () => workflowStages,
  getStageById: async (id: string) => stagesById[id] ?? null,
  getOperations: async () => workflowOperations,
  getOperationById: async (id: string) =>
    workflowOperations.find((op: WorkflowOperation) => op.id === id) ?? null,
  getInspectionSections: async () => inspectionSections,
  getWorkOrder: async () => workOrderMock,
  getInventoryActions: async () => inventoryActions,
  getInvoice: async () => invoiceMock,
  getDashboardKpis: async () => dashboardKpis,
  getRevenueComparison: async () => revenueComparison,
  getMonthlyComparison: async () => monthlyComparison,
  getTopFaults: async () => topFaults,
  getTopParts: async () => topParts,
  getTechnicianPerformance: async () => technicianPerformance,
  getStockAlerts: async () => stockAlerts,
  getDbTables: async () => [...dbTables],
}
