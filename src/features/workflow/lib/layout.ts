import type { Edge, Node } from '@xyflow/react'
import type { WorkflowOperation, WorkflowStage } from '@/types'

const NODE_WIDTH = 280
const NODE_HEIGHT = 160
/** Wide gap so the straight arrow + badge stay visible between cards */
const GAP_X = 460
const ROW_Y = 200

/** Horizontal RTL layout: first stage on the right, flowing left — same Y for straight arrows */
export function buildWorkflowLayout(stages: WorkflowStage[], operations: WorkflowOperation[]) {
  const nodes: Node[] = stages.map((stage, index) => ({
    id: stage.id,
    type: 'stageNode',
    position: {
      x: -index * GAP_X,
      y: ROW_Y,
    },
    data: { stage },
    style: { width: NODE_WIDTH },
    zIndex: 1,
  }))

  const edges: Edge[] = operations.map((op) => ({
    id: op.id,
    source: op.sourceStageId,
    target: op.targetStageId,
    type: 'operationEdge',
    animated: false,
    zIndex: 10,
    data: { operation: op },
  }))

  return { nodes, edges, NODE_WIDTH, NODE_HEIGHT, GAP_X }
}
