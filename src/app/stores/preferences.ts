import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * User accessibility preferences.
 * Persisted to localStorage so preferences survive page reloads.
 */
type PreferencesState = {
  /** Whether the user has explicitly opted for reduced motion */
  prefersReducedMotion: boolean
  /** Toggle reduced motion preference */
  toggleReducedMotion: () => void
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      prefersReducedMotion: false,
      toggleReducedMotion: () =>
        set((state) => ({ prefersReducedMotion: !state.prefersReducedMotion })),
    }),
    {
      name: 'blindui-preferences',
    },
  ),
)
