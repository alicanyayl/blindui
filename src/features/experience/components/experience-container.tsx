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
  const { speak, stop: stopSpeech } = useNarration()
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const isBlackoutActive = BLACKOUT_PHASES.includes(state.phase as typeof BLACKOUT_PHASES[number])

  // ── Escape handler ──────────────────────────────────────
  const handleEscape = useCallback(() => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current)
      revealTimerRef.current = null
    }

    stopSpeech()
    dispatch({ type: 'RESTART' })
  }, [dispatch, stopSpeech])

  // ── Global Keydown Listener (Escape + Guided Shortcuts) ──
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Escape key handling
      if (e.key === 'Escape' && state.phase !== 'preparation') {
        e.preventDefault()
        handleEscape()
        return
      }

      // 2. Guided Mode Educational Shortcuts (H=Heading, K=Link, F=Form)
      // MUST NOT run in Natural Mode, when modifier keys are pressed, or when typing in text controls
      if (state.mode === 'guided' && state.phase !== 'preparation') {
        // Ignore if any modifier key (Ctrl, Alt, Meta) is pressed
        if (e.ctrlKey || e.altKey || e.metaKey) {
          return
        }

        const activeEl = document.activeElement as HTMLElement | null
        const targetEl = e.target as HTMLElement | null
        const isEditable = (el: HTMLElement | null) => {
          if (!el) return false
          const tag = el.tagName.toLowerCase()
          if (tag === 'textarea' || tag === 'select') return true
          if (tag === 'input') {
            const type = (el as HTMLInputElement).type?.toLowerCase()
            // Allow H/K/F shortcuts on radio/checkbox/submit, but block on text/search/email/password/number inputs
            if (['text', 'search', 'email', 'password', 'tel', 'url', 'number'].includes(type)) {
              return true
            }
          }
          if (el.isContentEditable || el.getAttribute('contenteditable') === 'true') return true
          if (el.getAttribute('role') === 'textbox' || el.getAttribute('role') === 'searchbox') return true
          return false
        }

        if (isEditable(activeEl) || isEditable(targetEl)) {
          return
        }

        const key = e.key.toLowerCase()

        if (key === 'h') {
          e.preventDefault()
          const headings = Array.from(document.querySelectorAll<HTMLElement>('#main-content h1, #main-content h2, #main-content h3'))
            .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0 || isBlackoutActive)
          if (headings.length === 0) return

          const currIdx = headings.findIndex(el => el === document.activeElement || el.contains(document.activeElement))
          const nextIdx = (currIdx + 1) % headings.length
          const target = headings[nextIdx]
          if (!target) return

          // Use tabindex="-1" only (programmatic focus) to avoid corrupting native tab order
          if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1')
          }
          target.focus()

          const level = target.tagName.toLowerCase().replace('h', '')
          speak(`Başlık seviye ${level}: ${target.textContent?.trim() || ''}`, true)
        } else if (key === 'k') {
          e.preventDefault()
          const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#main-content a[href]'))
            .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0 || isBlackoutActive)
          if (links.length === 0) return

          const currIdx = links.findIndex(el => el === document.activeElement)
          const nextIdx = (currIdx + 1) % links.length
          const target = links[nextIdx]
          if (!target) return

          target.focus()
          speak(`Bağlantı: ${target.textContent?.trim() || target.getAttribute('aria-label') || ''}`, true)
        } else if (key === 'f') {
          e.preventDefault()
          const formControls = Array.from(document.querySelectorAll<HTMLElement>('#main-content input, #main-content button[type="submit"], #main-content fieldset'))
            .filter(el => el.offsetWidth > 0 || el.offsetHeight > 0 || isBlackoutActive)
          if (formControls.length === 0) return

          const currIdx = formControls.findIndex(el => el === document.activeElement || el.contains(document.activeElement))
          const nextIdx = (currIdx + 1) % formControls.length
          const target = formControls[nextIdx]
          if (!target) return

          if (!target.hasAttribute('tabindex') && target.tagName.toLowerCase() !== 'input' && target.tagName.toLowerCase() !== 'button') {
            target.setAttribute('tabindex', '-1')
          }
          target.focus()
          const labelText = target.getAttribute('aria-label') ||
            (target.id ? document.querySelector(`label[for="${target.id}"]`)?.textContent : null) ||
            target.textContent ||
            'Form öğesi'
          speak(`Form öğesi: ${labelText.trim()}`, true)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.phase, state.mode, handleEscape, isBlackoutActive, speak])

  // ── Pointer suppression (desktop fine-pointer only) ──────
  useEffect(() => {
    if (!isBlackoutActive) {
      document.body.style.cursor = ''
      document.documentElement.style.cursor = ''
      return
    }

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

  // ── Hide global header/footer from keyboard during experience ──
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
