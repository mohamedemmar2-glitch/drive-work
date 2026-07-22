export type StageStatus = 'completed' | 'current' | 'upcoming'

export type ModuleType =
  | 'inspection'
  | 'workOrder'
  | 'inventory'
  | 'invoice'
  | 'dashboard'
  | 'general'

export interface StageFile {
  id: string
  name: string
  type: 'image' | 'pdf' | 'video'
  url: string
}

export interface WorkflowStage {
  id: string
  number: number
  name: string
  shortDescription: string
  description: string
  goal: string
  responsible: string
  icon: string
  status: StageStatus
  dataUsed: string[]
  relatedTables: string[]
  relatedModules: string[]
  relatedOperations: string[]
  previousStageId: string | null
  nextStageId: string | null
  permissions: string[]
  notes: string[]
  files: StageFile[]
  moduleType: ModuleType
  color: string
}

export interface TimelineStep {
  order: number
  title: string
  description: string
}

export interface WorkflowOperation {
  id: string
  name: string
  description: string
  startedBy: string
  goal: string
  requiredData: string[]
  steps: TimelineStep[]
  mockTables: string[]
  beforeExecution: string[]
  afterExecution: string[]
  permissions: string[]
  finalResult: string
  nextStageId: string
  sourceStageId: string
  targetStageId: string
}

export interface InspectionItem {
  id: string
  name: string
  method: string
  result: string
  possibleFaults: string[]
  relatedParts: string[]
}

export interface InspectionSection {
  id: string
  name: string
  icon: string
  items: InspectionItem[]
}

export interface WorkOrderPart {
  name: string
  quantity: number
  salePrice: number
}

export interface WorkOrderLabor {
  name: string
  hours: number
  rate: number
}

export interface WorkOrderData {
  customer: {
    name: string
    phone: string
  }
  motorcycle: {
    brand: string
    model: string
    plate: string
    vin: string
  }
  technician: string
  parts: WorkOrderPart[]
  labors: WorkOrderLabor[]
  discount: number
  tax: number
  status: string
}

export interface InventoryAction {
  id: string
  name: string
  description: string
  icon: string
}

export interface InvoiceLine {
  name: string
  unitPrice: number
  quantity: number
  type: 'part' | 'labor'
}

export interface InvoiceData {
  lines: InvoiceLine[]
  discount: number
  tax: number
  paymentMethod: string
}

export interface DashboardKpi {
  id: string
  label: string
  value: string | number
  change: number
  changeLabel: string
  icon: string
  color: string
}

export interface ChartPoint {
  name: string
  value: number
  previous?: number
}

export interface TechnicianPerformance {
  name: string
  completed: number
  rating: number
}

export interface StockAlert {
  part: string
  quantity: number
  minQuantity: number
}
