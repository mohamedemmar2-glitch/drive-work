import { create } from 'zustand'
import { workflowStages } from '@/data/mock/stages'
import type { PlaybackMode, PlaybackPhase, PlaybackSpeed, PlaybackStatus } from './types'

interface PlaybackState {
  status: PlaybackStatus
  mode: PlaybackMode
  speed: PlaybackSpeed
  phase: PlaybackPhase
  currentIndex: number
  /** Highest stage index currently drawn on the canvas (-1 = nothing yet) */
  revealedUpTo: number
  activeEdgeId: string | null
  badgeActive: boolean
  autoDrawerEnabled: boolean
  isAutoDrawerOpen: boolean
  showJumpPicker: boolean
  showCompletion: boolean
  presentationMode: boolean
  totalStages: number

  setMode: (mode: PlaybackMode) => void
  setSpeed: (speed: PlaybackSpeed) => void
  setPhase: (phase: PlaybackPhase) => void
  setCurrentIndex: (index: number) => void
  setRevealedUpTo: (index: number) => void
  setActiveEdgeId: (id: string | null) => void
  setBadgeActive: (active: boolean) => void
  setAutoDrawerOpen: (open: boolean) => void
  toggleAutoDrawerEnabled: () => void
  setShowJumpPicker: (open: boolean) => void
  setShowCompletion: (open: boolean) => void
  setPresentationMode: (value: boolean) => void

  start: () => void
  pause: () => void
  resume: () => void
  stop: () => void
  restart: () => void
  enableAutoPlay: () => void
  complete: () => void
}

const total = workflowStages.length

export const usePlaybackStore = create<PlaybackState>((set, get) => ({
  status: 'idle',
  mode: 'automatic',
  speed: 'normal',
  phase: 'idle',
  currentIndex: 0,
  revealedUpTo: -1,
  activeEdgeId: null,
  badgeActive: false,
  autoDrawerEnabled: true,
  isAutoDrawerOpen: false,
  showJumpPicker: false,
  showCompletion: false,
  presentationMode: false,
  totalStages: total,

  setMode: (mode) =>
    set({
      mode,
      presentationMode: mode === 'presentation',
    }),

  setSpeed: (speed) => set({ speed }),
  setPhase: (phase) => set({ phase }),
  setCurrentIndex: (index) =>
    set({
      currentIndex: Math.max(0, Math.min(index, total - 1)),
    }),
  setRevealedUpTo: (index) => set({ revealedUpTo: index }),
  setActiveEdgeId: (id) => set({ activeEdgeId: id }),
  setBadgeActive: (active) => set({ badgeActive: active }),
  setAutoDrawerOpen: (open) => set({ isAutoDrawerOpen: open }),
  toggleAutoDrawerEnabled: () =>
    set((s) => ({ autoDrawerEnabled: !s.autoDrawerEnabled })),
  setShowJumpPicker: (open) => set({ showJumpPicker: open }),
  setShowCompletion: (open) => set({ showCompletion: open }),
  setPresentationMode: (value) =>
    set({
      presentationMode: value,
      mode: value ? 'presentation' : get().mode === 'presentation' ? 'automatic' : get().mode,
    }),

  start: () =>
    set({
      status: 'playing',
      phase: 'highlight-node',
      currentIndex: 0,
      revealedUpTo: 0,
      activeEdgeId: null,
      badgeActive: false,
      showCompletion: false,
      isAutoDrawerOpen: false,
    }),

  pause: () => {
    if (get().status !== 'playing') return
    set({ status: 'paused', isAutoDrawerOpen: false })
  },

  resume: () => {
    if (get().status !== 'paused') return
    set({ status: 'playing' })
  },

  stop: () =>
    set({
      status: 'idle',
      phase: 'idle',
      currentIndex: 0,
      revealedUpTo: -1,
      activeEdgeId: null,
      badgeActive: false,
      isAutoDrawerOpen: false,
      showCompletion: false,
    }),

  restart: () => {
    get().start()
  },

  enableAutoPlay: () =>
    set({
      mode: 'automatic',
      status: get().status === 'idle' || get().status === 'completed' ? 'playing' : get().status,
      phase: get().status === 'idle' || get().status === 'completed' ? 'highlight-node' : get().phase,
      currentIndex:
        get().status === 'idle' || get().status === 'completed' ? 0 : get().currentIndex,
      revealedUpTo:
        get().status === 'idle' || get().status === 'completed' ? 0 : get().revealedUpTo,
      showCompletion: false,
    }),

  complete: () =>
    set({
      status: 'completed',
      phase: 'celebrating',
      currentIndex: total - 1,
      revealedUpTo: total - 1,
      activeEdgeId: null,
      badgeActive: false,
      isAutoDrawerOpen: false,
      showCompletion: true,
    }),
}))
