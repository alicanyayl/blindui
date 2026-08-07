import React, { useEffect, useRef, useCallback } from 'react'
import { useExperience } from '../state/experience-store'
import { useNarration } from '../hooks/use-narration'
import { PreparationScreen } from './preparation'
import { ExperienceDocument } from './document'

const BLACKOUT_PHASES = [
  'transition', 'blackout', 'link-task', 'berkeley-interlude',
  'image-task', 'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'
] as const

export function ExperienceContainer() {
  const { state, dispatch } = useExperience()
  const { stop: stopSpeech } = useNarration()
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const isBlackoutActive = BLACKOUT_PHASES.includes(state.phase as typeof BLACKOUT_PHASES[number])

  // ── Escape handler ──────────────────────────────────────
  const handleEscape = useCallback(() => {
    // Clear any pending timeouts
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current)
      revealTimerRef.current = null
    }

    // Cancel speech immediately
    stopSpeech()

    // Restore state
    dispatch({ type: 'RESTART' })
  }, [dispatch, stopSpeech])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && state.phase !== 'preparation') {
        e.preventDefault()
        handleEscape()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.phase, handleEscape])

  // ── Pointer suppression (desktop only) ──────────────────
  useEffect(() => {
    if (!isBlackoutActive) {
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
      return
    }

    // Only suppress pointer on devices that actually have a fine pointer
    const hasPointer = window.matchMedia('(pointer: fine)').matches
    if (hasPointer) {
      document.body.style.cursor = 'none'
      document.documentElement.style.cursor = 'none'
    }

    return () => {
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
    }
  }, [isBlackoutActive])

  // ── Hide global nav from keyboard during active experience ──
  useEffect(() => {
    const header = document.querySelector('header')
    const footer = document.querySelector('footer')
    const isActive = state.phase !== 'preparation'

    if (isActive && header) {
      header.setAttribute('inert', '')
    }
    if (isActive && footer) {
      footer.setAttribute('inert', '')
    }

    return () => {
      if (header) header.removeAttribute('inert')
      if (footer) footer.removeAttribute('inert')
    }
  }, [state.phase])

  // ── Cleanup on unmount ──────────────────────────────────
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current)
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current)
      stopSpeech()
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
      const header = document.querySelector('header')
      const footer = document.querySelector('footer')
      if (header) header.removeAttribute('inert')
      if (footer) footer.removeAttribute('inert')
    }
  }, [stopSpeech])

  if (state.phase === 'preparation') {
    return <PreparationScreen />
  }

  return (
    <ExperienceDocument
      transitionTimerRef={transitionTimerRef}
      revealTimerRef={revealTimerRef}
    />
  )
}
