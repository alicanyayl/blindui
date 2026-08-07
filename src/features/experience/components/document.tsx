import React, { useEffect } from 'react'
import { Main, Container } from '@/components/ui/layout'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'
import { useExperience } from '../state/experience-store'
import { useNarration } from '../hooks/use-narration'
import { Interludes } from './interludes'

export function ExperienceDocument() {
  const { state, dispatch } = useExperience()
  const { speak, currentTranscript, isSpeaking } = useNarration()
  
  const prefersReducedMotion = typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false

  const isBlackoutActive = [
    'transition', 'blackout', 'link-task', 'berkeley-interlude', 
    'image-task', 'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'
  ].includes(state.phase)

  // Guided Mode Narration & Hints
  useEffect(() => {
    if (state.mode !== 'guided') return

    if (state.phase === 'calibration') {
      speak('Sayfayı gördünüz. Şimdi aşağıya kaydırın ve formu gönderin.', false)
    } else if (state.phase === 'blackout') {
      speak('Görsel katman çekildi. Fare burada size bir şey söylemeyecek. Tab tuşunu deneyin.', true)
    } else if (state.phase === 'link-task') {
      speak('Bağlantıyı buldunuz. Devam edin.', false)
    }
  }, [state.phase, state.mode, speak])

  const handleStartTransition = () => {
    dispatch({ type: 'SET_PHASE', payload: 'transition' })
    setTimeout(() => {
      dispatch({ type: 'SET_PHASE', payload: 'blackout' })
    }, prefersReducedMotion ? 0 : 3000)
  }

  const handleLinkTask = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault()
    if (isBlackoutActive) {
      dispatch({ type: 'COMPLETE_TASK', payload: 'link' })
      dispatch({ type: 'SET_PHASE', payload: 'berkeley-interlude' })
    }
  }

  const handleImageTask = () => {
    if (isBlackoutActive && state.phase === 'berkeley-interlude') {
      dispatch({ type: 'COMPLETE_TASK', payload: 'image' })
      dispatch({ type: 'SET_PHASE', payload: 'image-task' })
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (state.phase === 'image-task' || state.phase === 'form-task' || state.phase === 'kant-interlude') {
      dispatch({ type: 'COMPLETE_TASK', payload: 'form' })
      dispatch({ type: 'SET_PHASE', payload: 'husserl-interlude' })
    }
  }

  const renderVisualEffects = () => {
    // A simple sliding alignment visual effect
    const offset = isBlackoutActive ? '0px' : '20px'
    const opacity = isBlackoutActive ? 0 : 1
    
    return (
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-1000 ease-in-out hidden md:block"
        style={{ transform: `translateY(${offset})`, opacity, transition: prefersReducedMotion ? 'none' : 'all 3s ease' }}
        aria-hidden="true"
      >
        {/* Abstract shapes and floating text */}
        <div className="absolute top-[20%] left-[10%] text-9xl font-bold text-bg-surface-hover/10 mix-blend-difference">
          PERCEPTION
        </div>
        <div className="absolute top-[40%] right-[5%] text-9xl font-bold text-bg-surface-hover/10 mix-blend-difference">
          STRUCTURE
        </div>
      </div>
    )
  }

  return (
    <Main id="main-content" className="relative min-h-screen">
      {/* Decorative Blackout Layer (excluded from accessibility tree) */}
      <div 
        aria-hidden="true"
        className="fixed inset-0 bg-[#000] pointer-events-none z-40 transition-opacity"
        style={{
          opacity: isBlackoutActive ? 1 : (state.phase === 'visual-return' || state.phase === 'semantic-reveal' || state.phase === 'image-reveal' || state.phase === 'complete') ? 0 : 0,
          transitionDuration: prefersReducedMotion ? '0s' : '3s'
        }}
      />

      {/* Guided Mode Transcript */}
      {state.mode === 'guided' && isSpeaking && isBlackoutActive && (
        <div 
          aria-live="polite"
          className="fixed bottom-0 left-0 right-0 p-4 bg-[#111] text-accent-primary z-50 text-center font-mono text-sm border-t border-accent-primary/50 pointer-events-none"
        >
          {currentTranscript}
        </div>
      )}

      {/* Semantic Helpers - Visually hidden always, available to screen readers */}
      <div className="sr-only">
        {state.phase === 'blackout' && (
          <p>Görsel katman gizlendi. Sistem sizi klavyeyle baş başa bıraktı. Aşağıya doğru ilerleyin.</p>
        )}
      </div>

      <Container className="relative z-10 pt-24 pb-48">
        
        {renderVisualEffects()}
        
        <div className={`max-w-2xl mx-auto space-y-32 ${isBlackoutActive ? 'text-[#000] selection:bg-transparent' : ''}`}>
          
          <header className="space-y-6 relative">
            <div className="absolute -left-12 top-0 bottom-0 w-1 bg-accent-primary/20" aria-hidden="true" />
            <Heading level="h1" className="text-4xl md:text-5xl tracking-tight">
              Arayüzün Katmanları
            </Heading>
            <Text className="text-xl md:text-2xl text-text-secondary leading-relaxed max-w-[50ch]">
              Bir web arayüzü, piksellerin ekrana çizilmesinden çok daha fazlasıdır. 
              Piksellerin altında, bilgi mimarisi ve semantik bir sözleşme yatar.
            </Text>
          </header>

          <section aria-labelledby="section-link">
            <Heading level="h2" id="section-link" className="mb-4">Algı Üzerine</Heading>
            <Text className="mb-6">
              Web tasarımında yaygın bir hata, etkileşimi yalnızca görme eylemine bağlamaktır.
            </Text>
            <a 
              href="#algı" 
              onClick={handleLinkTask}
              className={`inline-block border border-border px-6 py-3 font-medium hover:bg-bg-surface-hover focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 ${isBlackoutActive ? 'focus:ring-offset-[#000] focus:border-transparent' : 'focus:ring-offset-bg-base'}`}
            >
              Algı üzerine kısa not
            </a>
          </section>

          {state.phase === 'berkeley-interlude' && <Interludes phase="berkeley-interlude" />}

          <section aria-labelledby="section-image" className="relative group">
            <Heading level="h2" id="section-image" className="mb-6">Görselin Ötesi</Heading>
            <div 
              className={`w-full aspect-[4/3] bg-bg-surface border border-border overflow-hidden relative ${isBlackoutActive ? 'pointer-events-none' : ''}`}
            >
              <img 
                src="https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1200" 
                alt="Gökyüzüne uzanan sonsuz gibi görünen beton bir merdiven. Merdivenin sonunda ışık hüzmesi beliriyor. Gölgeler keskin ve geometrik bir yapı oluşturuyor." 
                className="w-full h-full object-cover grayscale opacity-80"
                style={{
                  opacity: (state.phase === 'image-reveal' || state.phase === 'complete') ? 0.8 : (isBlackoutActive || state.phase === 'semantic-reveal' || state.phase === 'visual-return' ? 0 : 0.8)
                }}
                onFocus={handleImageTask}
                tabIndex={0}
              />
              {(state.phase === 'visual-return' || state.phase === 'semantic-reveal' || state.phase === 'image-reveal' || state.phase === 'complete') && (
                <div className={`absolute inset-0 bg-[#000] flex items-center justify-center transition-opacity duration-1000 ${state.phase === 'image-reveal' || state.phase === 'complete' ? 'opacity-0' : 'opacity-100'}`}>
                  {/* The black mask covers the image until 'image-reveal' */}
                </div>
              )}
            </div>
            
            {(state.phase === 'visual-return' || state.phase === 'semantic-reveal') && (
              <div className="mt-4">
                <Text className="mb-4">Biraz önce bunun içinde ne olduğunu biliyordunuz.</Text>
                <Button onClick={() => dispatch({ type: 'SET_PHASE', payload: 'image-reveal' })}>
                  Görüntüyü Göster
                </Button>
              </div>
            )}
          </section>

          {state.phase === 'kant-interlude' && <Interludes phase="kant-interlude" />}

          <section aria-labelledby="section-form">
            <Heading level="h2" id="section-form" className="mb-6">Sistem ile İletişim</Heading>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <fieldset className="border border-border p-6 md:p-8">
                <legend className="text-lg font-medium px-2 mb-4">Bu sayfada yolunuzu bulmanıza en çok ne yardımcı oldu?</legend>
                <div className="space-y-4">
                  {['Başlıklar', 'Bağlantı adları', 'Sesli yönlendirme', 'Form etiketleri', 'Diğer'].map((label) => (
                    <div key={label} className="flex items-center gap-3">
                      <input 
                        type="radio" 
                        id={`radio-${label}`} 
                        name="helper" 
                        value={label}
                        className={`w-4 h-4 accent-accent-primary focus:ring-accent-primary ${isBlackoutActive ? 'focus:ring-offset-[#000]' : ''}`}
                        required
                      />
                      <label htmlFor={`radio-${label}`} className="font-medium">
                        {label}
                      </label>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-border">
                  <Button 
                    type="submit" 
                    className={isBlackoutActive ? 'focus:ring-offset-[#000] text-transparent bg-transparent border-transparent hover:bg-transparent' : ''}
                    style={isBlackoutActive ? { outline: '2px solid transparent' } : {}}
                    onFocus={(e) => {
                      if (isBlackoutActive) {
                        e.currentTarget.style.outline = '2px solid #d4a847'
                        e.currentTarget.style.outlineOffset = '4px'
                      }
                    }}
                    onBlur={(e) => {
                      if (isBlackoutActive) {
                        e.currentTarget.style.outline = '2px solid transparent'
                      }
                    }}
                  >
                    Yanıtı Gönder
                  </Button>
                </div>
              </fieldset>
            </form>
          </section>

          {state.phase === 'husserl-interlude' && <Interludes phase="husserl-interlude" />}
          {state.phase === 'ibn-arabi-interlude' && <Interludes phase="ibn-arabi-interlude" />}

          {/* Calibration / Blackout trigger */}
          {state.phase === 'calibration' && (
            <div className="py-24 text-center border-t border-border mt-32">
              <Heading level="h2" className="mb-6">Sayfayı gördünüz.</Heading>
              <Text className="text-xl text-text-secondary mb-8">Şimdi aynı sayfadan görüntüyü çekelim.</Text>
              <Button size="lg" onClick={handleStartTransition}>Görsel Katmanı Kaldır</Button>
            </div>
          )}

          {/* End of experience actions */}
          {(state.phase === 'image-reveal' || state.phase === 'complete') && (
            <div className="py-24 text-center border-t border-border mt-32 animate-in fade-in duration-1000 delay-500">
              <Heading level="h2" className="mb-6 text-3xl">Arayüz ne zaman vardı?</Heading>
              <Text className="text-xl text-text-secondary mb-2">Gördüğünüzde mi, kullanabildiğinizde mi?</Text>
              
              <div className="mt-12 p-8 bg-bg-surface border border-border inline-block">
                <Text className="font-mono text-sm tracking-widest uppercase text-accent-primary mb-2">Ekran kapalıydı.</Text>
                <Text className="font-mono text-sm tracking-widest uppercase text-accent-primary">Arayüz hâlâ açıktı.</Text>
              </div>

              <div className="mt-16 flex items-center justify-center gap-4">
                <Button variant="outline" onClick={() => window.location.reload()}>Deneyimi Yeniden Başlat</Button>
                <Button onClick={() => window.location.href = '/'}>Ana Sayfaya Dön</Button>
              </div>
            </div>
          )}

        </div>
      </Container>
    </Main>
  )
}
