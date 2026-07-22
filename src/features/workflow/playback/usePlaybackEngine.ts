import { useCallback, useEffect, useRef } from 'react'
import { useReactFlow } from '@xyflow/react'
import { workflowOperations } from '@/data/mock/operations'
import { workflowStages } from '@/data/mock/stages'
import { usePlaybackStore } from './playbackStore'
import { SPEED_MS } from './types'

type AbortSignalState = {
  runId: number
  getRunId: () => number
}

async function waitWhilePlaying(ms: number, abort: AbortSignalState) {
  let remaining = ms
  let last = performance.now()

  while (remaining > 0) {
    if (abort.getRunId() !== abort.runId) return false
    const status = usePlaybackStore.getState().status
    if (status === 'idle') return false

    await new Promise<void>((r) => setTimeout(r, 40))
    const now = performance.now()
    const delta = now - last
    last = now

    if (status === 'playing') {
      // Re-scale remaining when speed changes mid-wait
      remaining -= delta
    }
  }
  return abort.getRunId() === abort.runId && usePlaybackStore.getState().status !== 'idle'
}

/**
 * Drives automatic / continuous / presentation playback.
 * Manual mode advances one transition then pauses.
 */
export function usePlaybackEngine() {
  const { getNode, setCenter } = useReactFlow()
  const runIdRef = useRef(0)

  const focus = useCallback(
    (stageId: string, duration: number, zoom = 1.2) => {
      const node = getNode(stageId)
      if (!node) return
      setCenter(node.position.x + 140, node.position.y + 80, { zoom, duration })
    },
    [getNode, setCenter],
  )

  const playFrom = useCallback(
    async (startIndex: number) => {
      const runId = ++runIdRef.current
      const abort: AbortSignalState = { runId, getRunId: () => runIdRef.current }

      usePlaybackStore.setState({
        status: 'playing',
        showCompletion: false,
        isAutoDrawerOpen: false,
        activeEdgeId: null,
        badgeActive: false,
      })

      let index = startIndex

      while (index < workflowStages.length) {
        if (runIdRef.current !== runId) return

        const store = () => usePlaybackStore.getState()
        const t = () => SPEED_MS[store().speed]
        const stage = workflowStages[index]
        if (!stage) return

        // 1. Reveal + highlight current node
        store().setPhase('highlight-node')
        store().setCurrentIndex(index)
        store().setRevealedUpTo(Math.max(store().revealedUpTo, index))
        store().setActiveEdgeId(null)
        store().setBadgeActive(false)
        focus(stage.id, t().camera)
        if (!(await waitWhilePlaying(t().camera + 280, abort))) return

        // 2. Show info / auto drawer
        store().setPhase('show-info')
        if (store().autoDrawerEnabled) {
          store().setAutoDrawerOpen(true)
          if (!(await waitWhilePlaying(t().drawerHold, abort))) return
          store().setAutoDrawerOpen(false)
          if (!(await waitWhilePlaying(180, abort))) return
        } else if (!(await waitWhilePlaying(t().nodeHold * 0.4, abort))) return

        // Final stage
        if (index >= workflowStages.length - 1) {
          if (store().mode === 'continuous') {
            usePlaybackStore.setState({ revealedUpTo: -1 })
            index = 0
            store().setPhase('waiting')
            if (!(await waitWhilePlaying(600, abort))) return
            continue
          }
          if (runIdRef.current === runId) store().complete()
          return
        }

        const operation = workflowOperations[index]
        if (!operation) {
          store().complete()
          return
        }

        // 3. Draw the arrow toward the next stage (next node still hidden)
        store().setPhase('animate-edge')
        store().setActiveEdgeId(operation.id)
        if (!(await waitWhilePlaying(t().edgeAnim, abort))) return

        // 4. Highlight action badge on the arrow
        store().setPhase('highlight-badge')
        store().setBadgeActive(true)
        if (!(await waitWhilePlaying(t().badgeHold, abort))) return

        // 5. Camera toward destination + reveal next node
        store().setPhase('move-camera')
        const nextStage = workflowStages[index + 1]
        store().setRevealedUpTo(index + 1)
        if (nextStage) focus(nextStage.id, t().camera)
        if (!(await waitWhilePlaying(t().camera + 200, abort))) return

        // 6. Activate destination
        store().setPhase('highlight-destination')
        store().setBadgeActive(false)
        store().setActiveEdgeId(null)
        store().setCurrentIndex(index + 1)
        if (!(await waitWhilePlaying(t().nodeHold * 0.35, abort))) return

        // Manual: one step then pause
        if (store().mode === 'manual') {
          store().pause()
          store().setPhase('waiting')
          return
        }

        // Continuous loops back; automatic/presentation continue
        if (store().mode === 'continuous' && index + 1 >= workflowStages.length - 1) {
          // Will complete on next loop iteration when index hits last
        }

        index += 1
        store().setPhase('waiting')
        if (!(await waitWhilePlaying(120, abort))) return
      }
    },
    [focus],
  )

  const start = useCallback(() => {
    usePlaybackStore.getState().start()
    void playFrom(0)
  }, [playFrom])

  const pause = useCallback(() => {
    usePlaybackStore.getState().pause()
  }, [])

  const resume = useCallback(() => {
    const s = usePlaybackStore.getState()
    if (s.status !== 'paused') return
    s.resume()
    // If paused after a finished step, continue the sequence from current index
    if (s.phase === 'waiting' || s.mode === 'manual') {
      void playFrom(s.currentIndex)
    }
    // Mid-step pause: waitWhilePlaying resumes automatically when status is playing
  }, [playFrom])

  const stop = useCallback(() => {
    runIdRef.current += 1
    usePlaybackStore.getState().stop()
  }, [])

  const restart = useCallback(() => {
    runIdRef.current += 1
    usePlaybackStore.getState().restart()
    void playFrom(0)
  }, [playFrom])

  const nextStep = useCallback(() => {
    const s = usePlaybackStore.getState()
    if (s.currentIndex >= workflowStages.length - 1) {
      s.complete()
      return
    }
    runIdRef.current += 1
    usePlaybackStore.setState({ mode: 'manual', status: 'playing' })
    void playFrom(s.currentIndex)
  }, [playFrom])

  const prevStep = useCallback(() => {
    runIdRef.current += 1
    const s = usePlaybackStore.getState()
    const prev = Math.max(0, s.currentIndex - 1)
    s.setActiveEdgeId(null)
    s.setBadgeActive(false)
    s.setAutoDrawerOpen(false)
    s.setCurrentIndex(prev)
    s.setRevealedUpTo(prev)
    s.setPhase('highlight-node')
    usePlaybackStore.setState({ status: 'paused', showCompletion: false })
    focus(workflowStages[prev]!.id, SPEED_MS[s.speed].camera)
  }, [focus])

  const jumpTo = useCallback(
    (index: number) => {
      runIdRef.current += 1
      const s = usePlaybackStore.getState()
      s.setShowJumpPicker(false)
      s.setShowCompletion(false)
      s.setActiveEdgeId(null)
      s.setBadgeActive(false)
      s.setAutoDrawerOpen(false)
      s.setCurrentIndex(index)
      s.setRevealedUpTo(index)
      s.setPhase('highlight-node')
      usePlaybackStore.setState({ status: 'paused' })
      focus(workflowStages[index]!.id, SPEED_MS[s.speed].camera)
    },
    [focus],
  )

  const enableAutoPlay = useCallback(() => {
    const s = usePlaybackStore.getState()
    s.setMode(s.presentationMode ? 'presentation' : 'automatic')
    const from = s.status === 'completed' || s.status === 'idle' ? 0 : s.currentIndex
    if (s.status === 'completed' || s.status === 'idle') s.start()
    void playFrom(from)
  }, [playFrom])

  useEffect(() => {
    return () => {
      runIdRef.current += 1
    }
  }, [])

  return {
    start,
    pause,
    resume,
    stop,
    restart,
    nextStep,
    prevStep,
    jumpTo,
    enableAutoPlay,
    focus,
  }
}
