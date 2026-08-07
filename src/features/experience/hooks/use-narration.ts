import { useState, useCallback, useEffect, useRef } from 'react'

export function useNarration() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [currentTranscript, setCurrentTranscript] = useState('')
  const synthRef = useRef<SpeechSynthesis | null>(
    typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
  )

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }, [])

  const speak = useCallback((text: string, force = false) => {
    if (!synthRef.current) return
    
    // Stop any ongoing speech if forcing
    if (force) {
      synthRef.current.cancel()
    } else if (synthRef.current.speaking) {
      // If we don't want to force and it's already speaking, we might just queue or skip. 
      // For now, we queue.
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'tr-TR'
    utterance.rate = 1.0
    utterance.pitch = 1.0

    utterance.onstart = () => {
      setIsSpeaking(true)
      setCurrentTranscript(text)
    }
    
    utterance.onend = () => {
      setIsSpeaking(false)
    }

    utterance.onerror = (e) => {
      console.error('SpeechSynthesis Error', e)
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

  return { speak, stop, isSpeaking, currentTranscript, setCurrentTranscript }
}
