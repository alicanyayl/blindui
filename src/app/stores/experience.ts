import { create } from 'zustand'

/**
 * BlindUI Experience state machine.
 * Manages the interactive experience's progression.
 */
type ExperienceStep = 'intro' | 'active' | 'reveal' | 'complete'
type ExperienceMode = 'guided' | 'natural'

type ExperienceState = {
  /** Current step in the experience */
  step: ExperienceStep
  /** Selected experience mode */
  mode: ExperienceMode
  /** Whether the visual layer is currently withdrawn */
  visualLayerHidden: boolean
  /** Set the current step */
  setStep: (step: ExperienceStep) => void
  /** Set the experience mode */
  setMode: (mode: ExperienceMode) => void
  /** Toggle the visual layer */
  toggleVisualLayer: () => void
  /** Reset experience to initial state */
  reset: () => void
}

const initialState = {
  step: 'intro' as ExperienceStep,
  mode: 'guided' as ExperienceMode,
  visualLayerHidden: false,
}

export const useExperienceStore = create<ExperienceState>()((set) => ({
  ...initialState,
  setStep: (step) => set({ step }),
  setMode: (mode) => set({ mode }),
  toggleVisualLayer: () =>
    set((state) => ({ visualLayerHidden: !state.visualLayerHidden })),
  reset: () => set(initialState),
}))
