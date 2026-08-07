import React, { useEffect } from 'react'
import { useExperience } from '../state/experience-store'
import { PreparationScreen } from './preparation'
import { ExperienceDocument } from './document'

export function ExperienceContainer() {
  const { state, dispatch } = useExperience()

  // Handle global Escape to safely exit blackout
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ['transition', 'blackout', 'link-task', 'berkeley-interlude', 'image-task', 'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'].includes(state.phase)) {
        dispatch({ type: 'SET_PHASE', payload: 'preparation' })
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.phase, dispatch])

  // Hide pointer if we are in active blackout phases
  useEffect(() => {
    const isPointerHidden = [
      'blackout', 'link-task', 'berkeley-interlude', 'image-task', 
      'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'
    ].includes(state.phase)

    if (isPointerHidden) {
      document.body.style.cursor = 'none'
      document.documentElement.style.cursor = 'none'
    } else {
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
    }

    return () => {
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
    }
  }, [state.phase])

  if (state.phase === 'preparation') {
    return <PreparationScreen />
  }

  return <ExperienceDocument />
}
