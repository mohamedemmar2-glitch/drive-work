import { createContext, useContext } from 'react'
import type { usePlaybackEngine } from './usePlaybackEngine'

export type PlaybackControls = ReturnType<typeof usePlaybackEngine>

const PlaybackContext = createContext<PlaybackControls | null>(null)

export const PlaybackProvider = PlaybackContext.Provider

export function usePlaybackControls() {
  const ctx = useContext(PlaybackContext)
  if (!ctx) {
    throw new Error('usePlaybackControls must be used within PlaybackProvider')
  }
  return ctx
}
