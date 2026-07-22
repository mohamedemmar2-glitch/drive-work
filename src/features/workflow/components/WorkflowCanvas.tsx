import { useCallback, useEffect, useMemo, useRef } from 'react'
import {
  Background,
  BackgroundVariant,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Node,
  type NodeMouseHandler,
} from '@xyflow/react'
import { buildWorkflowLayout } from '../lib/layout'
import { StageNode } from './StageNode'
import { OperationEdge } from './OperationEdge'
import { WorkflowToolbar } from './WorkflowToolbar'
import { useWorkflowStore } from '@/store/workflowStore'
import { usePlaybackStore } from '../playback/playbackStore'
import { usePlaybackEngine } from '../playback/usePlaybackEngine'
import { PlaybackProvider } from '../playback/PlaybackContext'
import { PlaybackControls } from '../playback/PlaybackControls'
import { PlaybackProgress } from '../playback/PlaybackProgress'
import { PlaybackTimeline } from '../playback/PlaybackTimeline'
import { PlaybackAutoDrawer } from '../playback/PlaybackAutoDrawer'
import { JumpToStageDialog } from '../playback/JumpToStageDialog'
import { CompletionOverlay } from '../playback/CompletionOverlay'
import { EmptyCanvasHint } from '../playback/EmptyCanvasHint'

const nodeTypes = { stageNode: StageNode }
const edgeTypes = { operationEdge: OperationEdge }

function WorkflowCanvasInner() {
  const stages = useWorkflowStore((s) => s.stages)
  const operations = useWorkflowStore((s) => s.operations)
  const openDrawer = useWorkflowStore((s) => s.openDrawer)
  const setFullscreen = useWorkflowStore((s) => s.setFullscreen)
  const presentationMode = usePlaybackStore((s) => s.presentationMode)
  const playbackStatus = usePlaybackStore((s) => s.status)
  const { fitView, zoomIn, zoomOut, setCenter, getNode } = useReactFlow()
  const containerRef = useRef<HTMLDivElement>(null)
  const playback = usePlaybackEngine()

  const layout = useMemo(() => buildWorkflowLayout(stages, operations), [stages, operations])
  const [nodes, setNodes, onNodesChange] = useNodesState(layout.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(layout.edges)

  const applyLayout = useCallback(() => {
    const next = buildWorkflowLayout(stages, operations)
    setNodes(next.nodes)
    setEdges(next.edges)
    requestAnimationFrame(() => {
      fitView({ padding: 0.2, duration: 600 })
    })
  }, [stages, operations, setNodes, setEdges, fitView])

  useEffect(() => {
    applyLayout()
  }, [applyLayout])

  const onNodeClick: NodeMouseHandler = useCallback(
    (_event, node) => {
      if (playbackStatus === 'playing') return
      openDrawer(node.id)
      const n = getNode(node.id)
      if (n) {
        setCenter(n.position.x + 140, n.position.y + 80, { zoom: 1.15, duration: 500 })
      }
    },
    [openDrawer, getNode, setCenter, playbackStatus],
  )

  const onFitView = useCallback(() => {
    fitView({ padding: 0.22, duration: 500 })
  }, [fitView])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === '+' || e.key === '=') zoomIn({ duration: 200 })
      if (e.key === '-' || e.key === '_') zoomOut({ duration: 200 })
      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) onFitView()
      if (e.code === 'Space') {
        e.preventDefault()
        const st = usePlaybackStore.getState().status
        if (st === 'playing') playback.pause()
        else if (st === 'paused') playback.resume()
        else playback.start()
      }

      if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        if (e.key === 'ArrowLeft') playback.nextStep()
        else playback.prevStep()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomIn, zoomOut, onFitView, playback])

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [setFullscreen])

  return (
    <PlaybackProvider value={playback}>
      <div ref={containerRef} className="relative h-full w-full bg-background">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(211,47,47,0.18), transparent 55%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(34,197,94,0.08), transparent 50%)',
          }}
        />

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.22 }}
          minZoom={0.25}
          maxZoom={1.8}
          panOnDrag
          zoomOnScroll
          attributionPosition="bottom-left"
          proOptions={{ hideAttribution: true }}
          defaultEdgeOptions={{ type: 'operationEdge', zIndex: 10 }}
          elevateEdgesOnSelect
          nodesConnectable={false}
          elementsSelectable
          onInit={(instance) => {
            instance.fitView({ padding: 0.28 })
          }}
          className="touch-flow"
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="#2a2f3a" />
          {!presentationMode && (
            <MiniMap
              className="!bottom-24 !hidden !scale-90 sm:!right-3 sm:!block"
              position="bottom-right"
              pannable
              zoomable
              nodeStrokeWidth={2}
              nodeColor={(node: Node) => {
                const id = node.id
                const pb = usePlaybackStore.getState()
                const idx = stages.findIndex((s) => s.id === id)
                if (pb.revealedUpTo < 0 || idx > pb.revealedUpTo) return '#1C1F26'
                if (idx < pb.currentIndex) return '#22C55E'
                if (idx === pb.currentIndex) return '#D32F2F'
                return '#6B7280'
              }}
              maskColor="rgba(15,17,21,0.75)"
            />
          )}
        </ReactFlow>

        <PlaybackControls />
        <PlaybackProgress />
        <PlaybackTimeline />
        <PlaybackAutoDrawer />
        <JumpToStageDialog />
        <CompletionOverlay />
        <EmptyCanvasHint />

        {!presentationMode && (
          <WorkflowToolbar
            onFitView={onFitView}
            onAutoLayout={applyLayout}
            containerRef={containerRef}
          />
        )}
      </div>
    </PlaybackProvider>
  )
}

export function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  )
}
