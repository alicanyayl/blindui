import React, { useState } from 'react'
import { Container } from '@/components/ui/layout'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'
import { useExperience } from '../state/experience-store'
import { useNarration } from '../hooks/use-narration'

export function PreparationScreen() {
  const { state, dispatch } = useExperience()
  const { speak, stop, isAvailable: speechAvailable } = useNarration()
  const [audioTesting, setAudioTesting] = useState(false)
  const [audioConfirmed, setAudioConfirmed] = useState(false)

  const handleSelectMode = (mode: 'natural' | 'guided') => {
    dispatch({ type: 'SET_MODE', payload: mode })
    if (mode === 'natural') {
      dispatch({ type: 'SET_PHASE', payload: 'calibration' })
    }
  }

  const handleTestAudio = () => {
    setAudioTesting(true)
    speak('Sesi başarıyla duyuyorsunuz.', true)
    // If speech is available, wait for utterance; otherwise confirm after a short visual delay
    const delay = speechAvailable ? 2500 : 1500
    setTimeout(() => {
      setAudioConfirmed(true)
      setAudioTesting(false)
    }, delay)
  }

  const handleStartGuided = () => {
    dispatch({ type: 'SET_AUDIO_ENABLED', payload: true })
    dispatch({ type: 'SET_PHASE', payload: 'calibration' })
    stop()
  }

  return (
    <div className="min-h-screen flex flex-col pt-24 pb-32">
      <Container className="flex-1 flex flex-col justify-center max-w-3xl mx-auto">

        {state.mode === null && (
          <div className="space-y-12">
            <div>
              <div className="text-[0.65rem] uppercase tracking-[0.2em] text-accent-primary mb-6 border border-accent-primary/50 inline-block px-2 py-1">
                DENEYİM
              </div>
              <Heading level="h1" className="mb-6">Deneyime Hazırlık</Heading>
              <Text variant="large" className="text-text-secondary leading-relaxed max-w-[55ch]">
                Bu sayfayı iki kez kullanacaksınız. Önce görsel haliyle, ardından görsel katman
                çekildiğinde. Nasıl ilerlemek istediğinizi seçin.
              </Text>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 border border-border bg-bg-surface flex flex-col">
                <Heading level="h3" className="mb-4">Mod A: Doğal Ekran Okuyucu</Heading>
                <Text className="text-text-secondary mb-8 flex-1 leading-relaxed">
                  Hâlihazırda NVDA, VoiceOver, TalkBack veya JAWS gibi bir ekran okuyucu
                  kullanıyorsanız bu modu seçin. BlindUI sizin ekran okuyucunuzun üzerine
                  konuşmayacaktır.
                </Text>
                <Button
                  onClick={() => handleSelectMode('natural')}
                  variant="outline"
                  className="w-full justify-center"
                >
                  Doğal Mod ile Başla
                </Button>
              </div>

              <div className="p-8 border border-border bg-bg-surface flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent-primary/5 rounded-bl-full" aria-hidden="true" />
                <Heading level="h3" className="mb-4">Mod B: Kılavuzlu Mod</Heading>
                <Text className="text-text-secondary mb-8 flex-1 leading-relaxed">
                  Ekran okuyucu kullanmayan gören bir kullanıcıysanız bu modu seçin.
                  Sınırlı bir sesli yönlendirme ve klavye-oryantasyon desteği sağlanacaktır.
                  Bu bir ekran okuyucu simülasyonu değildir.
                </Text>
                <Button
                  onClick={() => handleSelectMode('guided')}
                  className="w-full justify-center"
                >
                  Kılavuzlu Mod ile Başla
                </Button>
              </div>
            </div>
          </div>
        )}

        {state.mode === 'guided' && state.phase === 'preparation' && (
          <div className="space-y-12">
            <div>
              <Heading level="h2" className="mb-6">Ses Kontrolü</Heading>
              <Text variant="large" className="text-text-secondary leading-relaxed">
                Bu deneyim ses kullanır. Kulaklık önerilir. Devam etmeden önce sesi test edin.
              </Text>
            </div>

            {!speechAvailable && (
              <div className="p-4 border border-yellow-500/30 bg-yellow-500/5 text-yellow-200 text-sm">
                Tarayıcınız Web Speech API'yi desteklemiyor. Sesli yönlendirme yerine yazılı
                kılavuzlama kullanılacaktır.
              </div>
            )}

            <div className="p-8 border border-border bg-bg-surface space-y-6">
              <div className="flex gap-4 items-center flex-wrap">
                <Button
                  onClick={handleTestAudio}
                  disabled={audioTesting}
                  variant={audioConfirmed ? 'outline' : 'default'}
                >
                  {audioTesting ? 'Test ediliyor…' : 'Sesi Test Et'}
                </Button>
                {audioConfirmed && (
                  <span className="text-signal-verified text-sm font-medium flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-signal-verified inline-block" />
                    {speechAvailable ? 'Ses onayı alındı' : 'Yazılı mod aktif'}
                  </span>
                )}
              </div>

              {audioConfirmed && (
                <div className="pt-6 border-t border-border">
                  <Button onClick={handleStartGuided} size="lg">
                    {speechAvailable ? 'Duyuyorum, devam et' : 'Devam et'}
                  </Button>
                </div>
              )}
            </div>

            <button
              onClick={() => dispatch({ type: 'SET_MODE', payload: null })}
              className="text-sm text-text-muted hover:text-text-primary underline underline-offset-4"
            >
              Geri dön ve modu değiştir
            </button>
          </div>
        )}

      </Container>
    </div>
  )
}
