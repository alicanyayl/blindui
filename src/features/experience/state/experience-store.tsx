import React, { createContext, useContext, useReducer } from 'react'
import type { ReactNode } from 'react'

export type ExperiencePhase =
  | 'preparation'
  | 'audio-check'
  | 'calibration'
  | 'transition'
  | 'blackout'
  | 'link-task'
  | 'berkeley-interlude'
  | 'image-task'
  | 'kant-interlude'
  | 'form-task'
  | 'husserl-interlude'
  | 'ibn-arabi-interlude'
  | 'visual-return'
  | 'semantic-reveal'
  | 'image-reveal'
  | 'complete'

export type ExperienceMode = 'natural' | 'guided' | null

interface ExperienceState {
  phase: ExperiencePhase
  mode: ExperienceMode
  audioEnabled: boolean
  tasksCompleted: {
    link: boolean
    image: boolean
    form: boolean
  }
}

const initialState: ExperienceState = {
  phase: 'preparation',
  mode: null,
  audioEnabled: false,
  tasksCompleted: {
    link: false,
    image: false,
    form: false
  }
}

type ExperienceAction =
  | { type: 'SET_PHASE'; payload: ExperiencePhase }
  | { type: 'SET_MODE'; payload: ExperienceMode }
  | { type: 'SET_AUDIO_ENABLED'; payload: boolean }
  | { type: 'COMPLETE_TASK'; payload: keyof ExperienceState['tasksCompleted'] }
  | { type: 'RESTART' }

function experienceReducer(state: ExperienceState, action: ExperienceAction): ExperienceState {
  switch (action.type) {
    case 'SET_PHASE':
      return { ...state, phase: action.payload }
    case 'SET_MODE':
      return { ...state, mode: action.payload }
    case 'SET_AUDIO_ENABLED':
      return { ...state, audioEnabled: action.payload }
    case 'COMPLETE_TASK':
      return {
        ...state,
        tasksCompleted: {
          ...state.tasksCompleted,
          [action.payload]: true
        }
      }
    case 'RESTART':
      return initialState
    default:
      return state
  }
}

interface ExperienceContextType {
  state: ExperienceState
  dispatch: React.Dispatch<ExperienceAction>
}

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined)

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(experienceReducer, initialState)

  return (
    <ExperienceContext.Provider value={{ state, dispatch }}>
      {children}
    </ExperienceContext.Provider>
  )
}

export function useExperience() {
  const context = useContext(ExperienceContext)
  if (context === undefined) {
    throw new Error('useExperience must be used within an ExperienceProvider')
  }
  return context
}
