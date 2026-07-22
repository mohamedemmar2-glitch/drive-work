export type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed'
export type PlaybackMode = 'manual' | 'automatic' | 'continuous' | 'presentation'
export type PlaybackSpeed = 'slow' | 'normal' | 'fast'
export type PlaybackPhase =
  | 'idle'
  | 'highlight-node'
  | 'show-info'
  | 'animate-edge'
  | 'highlight-badge'
  | 'move-camera'
  | 'highlight-destination'
  | 'waiting'
  | 'celebrating'

export const SPEED_MS: Record<
  PlaybackSpeed,
  { nodeHold: number; edgeAnim: number; badgeHold: number; drawerHold: number; camera: number }
> = {
  slow: { nodeHold: 3200, edgeAnim: 2200, badgeHold: 900, drawerHold: 2800, camera: 900 },
  normal: { nodeHold: 2000, edgeAnim: 1400, badgeHold: 600, drawerHold: 1800, camera: 650 },
  fast: { nodeHold: 1100, edgeAnim: 800, badgeHold: 350, drawerHold: 1000, camera: 420 },
}
