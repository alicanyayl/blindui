import { useState, useCallback, useEffect, useRef } from 'react'

const hasSpeechSynthesis = typeof window !== 'undefined' && 'speechSynthesis' in window

export function useNarration() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentTranscript, setCurrentTranscript] = useState('')
  const isAvailable = hasSpeechSynthesis

  const synthRef = useRef<SpeechSynthesis | null>(hasSpeechSynthesis ? window.speechSynthesis : null)


  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel()
    }
    setIsSpeaking(false)
    setCurrentTranscript('')
  }, [])

  const speak = useCallback((text: string, force = false) => {
    // Always update transcript for visual fallback even if speech is unavailable
    setCurrentTranscript(text)

    if (!synthRef.current) {
      // No speech available — show transcript briefly, then clear
      setIsSpeaking(true)
      const id = setTimeout(() => setIsSpeaking(false), 4000)
      return () => clearTimeout(id)
    }

    if (force) {
      synthRef.current.cancel()
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'tr-TR'
    utterance.rate = 0.95
    utterance.pitch = 1.0

    utterance.onstart = () => {
      setIsSpeaking(true)
      setCurrentTranscript(text)
    }

    utterance.onend = () => {
      setIsSpeaking(false)
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
    }

    synthRef.current.speak(utterance)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    const synth = synthRef.current
    return () => {
      if (synth) {
        synth.cancel()
      }
    }
  }, [])

  return { speak, stop, isSpeaking, isAvailable, currentTranscript, setCurrentTranscript }
}
