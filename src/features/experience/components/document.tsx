import React, { useEffect, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import { Main, Container } from '@/components/ui/layout'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'
import { useExperience } from '../state/experience-store'
import { useNarration } from '../hooks/use-narration'

const BLACKOUT_PHASES = [
  'transition', 'blackout', 'link-task', 'berkeley-interlude',
  'image-task', 'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'
] as const

interface ExperienceDocumentProps {
  transitionTimerRef: MutableRefObject<ReturnType<typeof setTimeout> | null>
  revealTimerRef: MutableRefObject<ReturnType<typeof setTimeout> | null>
}

export function ExperienceDocument({ transitionTimerRef, revealTimerRef }: ExperienceDocumentProps) {
  const { state, dispatch } = useExperience()
  const { speak, currentTranscript, isSpeaking } = useNarration()
  const formRef = useRef<HTMLFormElement>(null)
  const [formError, setFormError] = useState('')
  const [selectedRadio, setSelectedRadio] = useState('')
  const mainRef = useRef<HTMLElement>(null)

  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  const isBlackoutActive = BLACKOUT_PHASES.includes(state.phase as typeof BLACKOUT_PHASES[number])
  const isPostBlackout = ['visual-return', 'semantic-reveal', 'image-reveal', 'complete'].includes(state.phase)

  // Focus main on calibration entry
  useEffect(() => {
    if (state.phase === 'calibration' && mainRef.current) {
      mainRef.current.focus()
    }
  }, [state.phase])

  // Guided narration
  useEffect(() => {
    if (state.mode !== 'guided') return

    const messages: Partial<Record<string, string>> = {
      'calibration': 'Sayfayı görüyorsunuz. Aşağıya kaydırın, metni okuyun, formu keşfedin. Hazır olduğunuzda "Görsel Katmanı Kaldır" butonuna basın.',
      'blackout': 'Görsel katman çekildi. Fare burada size bir şey söylemeyecek. Tab tuşunu deneyin.',
      'berkeley-interlude': 'Berkeley soruyor: görmediğiniz şey ortadan kalktı mı?',
      'kant-interlude': 'Kant soruyor: görüntünün kendisine mi sahiptiniz?',
      'husserl-interlude': 'Sayfa değişmedi. Ama onu deneyimleme biçiminiz değişti.',
      'ibn-arabi-interlude': 'Görünen çekildi. Ardındaki düzen çekilmedi.',
      'visual-return': 'Görsel katman geri dönüyor.',
    }
    const msg = messages[state.phase]
    if (msg) speak(msg, true)
  }, [state.phase, state.mode, speak])

  // ── Handlers ──────────────────────────────────────────

  const handleStartTransition = () => {
    dispatch({ type: 'SET_PHASE', payload: 'transition' })
    transitionTimerRef.current = setTimeout(() => {
      dispatch({ type: 'SET_PHASE', payload: 'blackout' })
      transitionTimerRef.current = null
    }, prefersReducedMotion ? 0 : 2000)
  }

  const handleLinkTask = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault()
    if (isBlackoutActive) {
      dispatch({ type: 'COMPLETE_TASK', payload: 'link' })
      dispatch({ type: 'SET_PHASE', payload: 'berkeley-interlude' })
    }
  }

  const handleImageContinue = () => {
    dispatch({ type: 'COMPLETE_TASK', payload: 'image' })
    dispatch({ type: 'SET_PHASE', payload: 'kant-interlude' })
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRadio) {
      setFormError('Lütfen bir seçenek işaretleyin.')
      // Focus the first radio for recovery
      const firstRadio = formRef.current?.querySelector('input[type="radio"]') as HTMLInputElement | null
      firstRadio?.focus()
      return
    }
    setFormError('')
    dispatch({ type: 'COMPLETE_TASK', payload: 'form' })
    dispatch({ type: 'SET_PHASE', payload: 'husserl-interlude' })
  }

  const handleInterludeNext = (current: string) => {
    const transitions: Record<string, string> = {
      'berkeley-interlude': 'image-task',
      'kant-interlude': 'form-task',
      'husserl-interlude': 'ibn-arabi-interlude',
    }
    if (current === 'ibn-arabi-interlude') {
      dispatch({ type: 'SET_PHASE', payload: 'visual-return' })
      revealTimerRef.current = setTimeout(() => {
        dispatch({ type: 'SET_PHASE', payload: 'semantic-reveal' })
        revealTimerRef.current = null
      }, prefersReducedMotion ? 200 : 2500)
    } else if (transitions[current]) {
      dispatch({ type: 'SET_PHASE', payload: transitions[current] as typeof state.phase })
    }
  }

  const transitionDuration = prefersReducedMotion ? '0s' : '2s'

  return (
    <Main id="main-content" ref={mainRef} tabIndex={-1} className="relative min-h-screen outline-none">

      {/* ══════════════════════════════════════════════════════
          BLACKOUT OVERLAY — pointer-intercepting, covers everything
          ══════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        data-testid="blackout-overlay"
        className="fixed inset-0 z-[9999] transition-opacity"
        style={{
          backgroundColor: '#000',
          opacity: isBlackoutActive ? 1 : 0,
          pointerEvents: isBlackoutActive ? 'all' : 'none',
          transitionDuration,
        }}
        onClick={(e) => {
          // Swallow all pointer clicks during blackout
          if (isBlackoutActive) {
            e.stopPropagation()
            e.preventDefault()
          }
        }}
      />

      {/* ══════════════════════════════════════════════════════
          GUIDED MODE TRANSCRIPT
          ══════════════════════════════════════════════════════ */}
      {state.mode === 'guided' && isSpeaking && isBlackoutActive && (
        <div
          aria-live="polite"
          className="fixed bottom-0 left-0 right-0 p-4 bg-[#111] text-accent-primary z-[10000] text-center font-mono text-sm border-t border-accent-primary/30 pointer-events-none"
        >
          {currentTranscript}
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          VISUALLY HIDDEN SEMANTIC GUIDANCE
          (sr-only; never displayed, always in a11y tree)
          ══════════════════════════════════════════════════════ */}
      <div className="sr-only" aria-live="polite">
        {state.phase === 'blackout' && (
          <p>Görsel katman gizlendi. Klavye ile ilerleyin. Sayfada başlıklar, bağlantılar ve bir form bulunuyor. Tab ile ilerleyin veya başlık kısayolları ile gezinin.</p>
        )}
        {state.phase === 'link-task' && (
          <p>Bağlantıyı buldunuz. Bağlantıyı etkinleştirerek devam edin.</p>
        )}
        {state.phase === 'image-task' && (
          <p>Bir görsel bölümündesiniz. Görselin alt açıklaması mevcut. İlerlemek için devam butonunu bulun.</p>
        )}
        {state.phase === 'form-task' && (
          <p>Bir form bölümündesiniz. Soruyu cevaplayın ve yanıtı gönderin.</p>
        )}
      </div>

      <Container className="relative z-10 pt-24 pb-48">

        {/* ── Decorative background text ── */}
        {!isBlackoutActive && !isPostBlackout && (
          <div className="absolute inset-0 pointer-events-none hidden md:block overflow-hidden" aria-hidden="true">
            <div
              className="absolute top-[15%] -left-[5%] text-[8rem] font-bold leading-none tracking-tighter select-none"
              style={{ color: 'var(--color-bg-surface-hover)', opacity: 0.06 }}
            >
              ALGI
            </div>
            <div
              className="absolute top-[45%] -right-[3%] text-[8rem] font-bold leading-none tracking-tighter select-none"
              style={{ color: 'var(--color-bg-surface-hover)', opacity: 0.06 }}
            >
              YAPI
            </div>
          </div>
        )}

        <div className="max-w-2xl mx-auto space-y-24">

          {/* ══════════════════════════════════════════════════
              HEADER / H1
              ══════════════════════════════════════════════════ */}
          <header className="space-y-6 relative pt-8">
            <div className="absolute -left-8 md:-left-12 top-0 bottom-0 w-[3px] bg-accent-primary/20" aria-hidden="true" />
            <Heading level="h1" className="text-4xl md:text-5xl tracking-tight leading-[1.15]">
              Arayüzün Katmanları
            </Heading>
            <Text className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-[52ch]">
              Bir web arayüzü, piksellerin ekrana çizilmesinden çok daha fazlasıdır.
              Piksellerin altında, bilgi mimarisi ve semantik bir sözleşme yatar.
            </Text>
          </header>

          {/* ══════════════════════════════════════════════════
              SECTION 1: Link Task
              ══════════════════════════════════════════════════ */}
          <section aria-labelledby="section-link">
            <Heading level="h2" id="section-link" className="mb-4">Algı Üzerine</Heading>
            <Text className="mb-6 leading-relaxed">
              Web tasarımında yaygın bir hata, etkileşimi yalnızca görme eylemine bağlamaktır.
              Bir bağlantının mavi ve altı çizili olması, onun var olmasını sağlayan şey değildir.
              Onu var kılan şey, anlamsal ilişkisidir.
            </Text>
            {/* Humour: bad link example */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Aşağıdaki bağlantı "buraya tıklayın" demiyor. Çünkü biz burada medeniyiz.)
            </Text>
            <a
              href="#algi-notu"
              onClick={handleLinkTask}
              className="inline-block border border-border px-6 py-3 font-medium transition-colors hover:bg-bg-surface-hover focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-base"
            >
              Algı üzerine kısa not
            </a>
          </section>

          {/* ── Berkeley Interlude ── */}
          {state.phase === 'berkeley-interlude' && (
            <section aria-label="George Berkeley düşüncesi" className="py-12 border-l-2 border-accent-primary/30 pl-8 my-8">
              <Text className="text-sm uppercase tracking-widest text-accent-primary mb-4">George Berkeley</Text>
              <Text className="text-xl leading-relaxed mb-3">
                Görmediğiniz şey az önce ortadan kalkmış mıydı?
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6">
                Berkeley, algılanmayan bir nesnenin varlığını yalnızca Tanrı'nın sürekli algısıyla
                güvence altına alıyordu. Burada ise başka bir süreklilik var: yapının kendisi.
                Siz görmüyordunuz. Yapı çalışmaya devam ediyordu.
              </Text>
              <button
                onClick={() => handleInterludeNext('berkeley-interlude')}
                className="text-sm text-accent-primary underline underline-offset-4 hover:text-accent-primary/80 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
                aria-label="Devam et"
              >
                Devam →
              </button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              SECTION 2: Image
              ══════════════════════════════════════════════════ */}
          <section aria-labelledby="section-image">
            <Heading level="h2" id="section-image" className="mb-6">Görselin Ötesi</Heading>
            <Text className="mb-6 leading-relaxed">
              Bir görselin alt açıklaması, onun "ikincil temsili" değildir.
              Yapısal olarak, alt açıklaması olan bir görsel zaten iki katmanda var olan bir nesnedir.
            </Text>
            {/* Humour: bad alt text commentary */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Bu görselin alt açıklaması "resim" yazmıyor. O da ayrı bir medeniyet işareti.)
            </Text>
            <div className="w-full aspect-[4/3] bg-bg-surface border border-border overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1507400492013-162706c8c05e?auto=format&fit=crop&q=80&w=1200"
                alt="Karanlık bir oda içinde, ince uzun bir pencereden süzülen tek bir ışık huzmesi döşemeye düşüyor. Işığın vurduğu yerde toz zerreleri havada süzülüyor. Odanın geri kalanı simsiyah, ama pencerenin çerçevesi ve duvar dokusu ışıkla ortaya çıkıyor."
                className="w-full h-full object-cover"
                style={{
                  opacity: isPostBlackout && state.phase !== 'image-reveal' && state.phase !== 'complete' ? 0 : (isBlackoutActive ? 0 : 0.85),
                  filter: isBlackoutActive ? 'brightness(0)' : 'grayscale(0.3)',
                  transition: `opacity ${transitionDuration}, filter ${transitionDuration}`,
                }}
              />
              {/* Black mask that persists after visual return until user reveals */}
              {isPostBlackout && state.phase !== 'image-reveal' && state.phase !== 'complete' && (
                <div className="absolute inset-0 bg-[#000]" aria-hidden="true" />
              )}
            </div>

            {/* Image reveal prompt */}
            {(state.phase === 'visual-return' || state.phase === 'semantic-reveal') && (
              <div className="mt-6 p-6 border border-border bg-bg-surface">
                <Text className="mb-4 text-text-secondary">
                  Biraz önce bu görselin içinde ne olduğunu biliyordunuz — onu görmeden.
                </Text>
                <Button onClick={() => dispatch({ type: 'SET_PHASE', payload: 'image-reveal' })}>
                  Görüntüyü Göster
                </Button>
              </div>
            )}

            {/* Image continue button during blackout */}
            {state.phase === 'image-task' && (
              <div className="mt-6">
                <button
                  onClick={handleImageContinue}
                  className="text-sm text-accent-primary underline underline-offset-4 hover:text-accent-primary/80 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
                  aria-label="Devam et"
                >
                  Devam →
                </button>
              </div>
            )}
          </section>

          {/* ── Kant Interlude ── */}
          {state.phase === 'kant-interlude' && (
            <section aria-label="Immanuel Kant düşüncesi" className="py-12 border-l-2 border-accent-primary/30 pl-8 my-8">
              <Text className="text-sm uppercase tracking-widest text-accent-primary mb-4">Immanuel Kant</Text>
              <Text className="text-xl leading-relaxed mb-3">
                Az önce görüntünün kendisine mi sahiptiniz, yoksa onun size sunulan bir biçimine mi?
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6">
                Kant, şeylerin bize göründüğü biçim ile kendinde şey arasını ayırıyordu.
                Web'de gördüğünüz yüzey, yapının tek temsil biçimi değildir — yalnızca bir
                görünüşüdür. Az önce başka bir görünüşle karşılaştınız.
              </Text>
              <button
                onClick={() => handleInterludeNext('kant-interlude')}
                className="text-sm text-accent-primary underline underline-offset-4 hover:text-accent-primary/80 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
                aria-label="Devam et"
              >
                Devam →
              </button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              SECTION 3: Form Task
              ══════════════════════════════════════════════════ */}
          <section aria-labelledby="section-form">
            <Heading level="h2" id="section-form" className="mb-6">Sistem ile İletişim</Heading>
            {/* Humour: bad form conventions */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Bu formda "Lütfen tüm alanları doldurunuz" yazan işe yaramaz bir uyarı yok.
              Burada her şey zaten etiketli.)
            </Text>
            <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-6" noValidate>
              <fieldset className="border border-border p-6 md:p-8">
                <legend className="text-lg font-medium px-2 mb-4">
                  Bu sayfada yolunuzu bulmanıza en çok ne yardımcı oldu?
                </legend>
                <div className="space-y-4" role="radiogroup" aria-describedby={formError ? 'form-error' : undefined}>
                  {['Başlıklar', 'Bağlantı adları', 'Sesli yönlendirme', 'Form etiketleri', 'Hiçbiri / emin değilim'].map((label) => (
                    <div key={label} className="flex items-center gap-3">
                      <input
                        type="radio"
                        id={`radio-${label}`}
                        name="helper"
                        value={label}
                        checked={selectedRadio === label}
                        onChange={() => {
                          setSelectedRadio(label)
                          setFormError('')
                        }}
                        className="w-4 h-4 accent-accent-primary"
                        aria-invalid={formError ? 'true' : undefined}
                      />
                      <label htmlFor={`radio-${label}`} className="font-medium cursor-pointer">
                        {label}
                      </label>
                    </div>
                  ))}
                </div>

                {/* Accessible error message */}
                {formError && (
                  <div id="form-error" role="alert" className="mt-4 p-3 border border-red-500/30 bg-red-500/5 text-red-400 text-sm">
                    {formError}
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-border">
                  <Button type="submit">
                    Yanıtı Gönder
                  </Button>
                </div>
              </fieldset>
            </form>
          </section>

          {/* ── Husserl Interlude ── */}
          {state.phase === 'husserl-interlude' && (
            <section aria-label="Edmund Husserl düşüncesi" className="py-12 border-l-2 border-accent-primary/30 pl-8 my-8">
              <Text className="text-sm uppercase tracking-widest text-accent-primary mb-4">Edmund Husserl</Text>
              <Text className="text-xl leading-relaxed mb-3">
                Sayfa değişmedi.
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6">
                Ama sizin için sayfanın oluşma biçimi — veriliş tarzı — değişti. Aynı nesne,
                farklı bir bilinç kipinde yeniden kuruldu.
              </Text>
              <button
                onClick={() => handleInterludeNext('husserl-interlude')}
                className="text-sm text-accent-primary underline underline-offset-4 hover:text-accent-primary/80 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
                aria-label="Devam et"
              >
                Devam →
              </button>
            </section>
          )}

          {/* ── İbnü'l-Arabî Interlude ── */}
          {state.phase === 'ibn-arabi-interlude' && (
            <section aria-label="İbnü'l-Arabî düşüncesi" className="py-12 border-l-2 border-accent-primary/30 pl-8 my-8">
              <Text className="text-sm uppercase tracking-widest text-accent-primary mb-4">İbnü'l-Arabî</Text>
              <Text className="text-xl leading-relaxed mb-3">
                Görünen çekildi.
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6">
                Ardındaki düzen çekilmedi. Zahir gizlendiğinde bâtın ortaya çıkmadı — zaten oradaydı.
                Yapı, görünür olmayı beklemiyordu.
              </Text>
              <button
                onClick={() => handleInterludeNext('ibn-arabi-interlude')}
                className="text-sm text-accent-primary underline underline-offset-4 hover:text-accent-primary/80 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2"
                aria-label="Son adım"
              >
                Devam →
              </button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              CALIBRATION TRIGGER (shown only in calibration phase)
              ══════════════════════════════════════════════════ */}
          {state.phase === 'calibration' && (
            <div className="py-20 text-center border-t border-border mt-16">
              <Heading level="h2" className="mb-4">Sayfayı gördünüz.</Heading>
              <Text className="text-lg text-text-secondary mb-8 max-w-[40ch] mx-auto">
                Şimdi aynı sayfadan görsel katmanı çekeceğiz. Sayfa değişmeyecek. Sadece görüntüsü gidecek.
              </Text>
              <Button size="lg" onClick={handleStartTransition}>
                Görsel Katmanı Kaldır
              </Button>
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              SEMANTIC SKELETON REVEAL
              ══════════════════════════════════════════════════ */}
          {state.phase === 'semantic-reveal' && (
            <div className="py-16 space-y-8 animate-in fade-in duration-700">
              <Heading level="h2" className="text-2xl mb-6">Yapının Haritası</Heading>
              <Text className="text-text-secondary mb-8">
                Az önce bu sayfanın yüzeyini gördünüz, sonra görmeden kullandınız.
                Aşağıda, bu sayfa boyunca sizi taşıyan yapısal iskelet:
              </Text>
              <div className="font-mono text-sm space-y-2 p-6 border border-border bg-bg-surface" role="presentation" aria-hidden="true">
                <div className="text-text-muted">{'<'}nav{'>'}  <span className="text-accent-primary">Gezinme</span></div>
                <div className="text-text-muted pl-4">{'<'}main{'>'}  <span className="text-accent-primary">Ana İçerik</span></div>
                <div className="text-text-muted pl-8">{'<'}h1{'>'}  <span className="text-text-primary">Arayüzün Katmanları</span></div>
                <div className="text-text-muted pl-8">{'<'}h2{'>'}  <span className="text-text-primary">Algı Üzerine</span></div>
                <div className="text-text-muted pl-12">{'<'}a{'>'}  <span className="text-accent-primary">Algı üzerine kısa not</span></div>
                <div className="text-text-muted pl-8">{'<'}h2{'>'}  <span className="text-text-primary">Görselin Ötesi</span></div>
                <div className="text-text-muted pl-12">{'<'}img alt="..."{'>'}  <span className="text-accent-primary">Karanlık oda, ışık huzmesi</span></div>
                <div className="text-text-muted pl-8">{'<'}h2{'>'}  <span className="text-text-primary">Sistem ile İletişim</span></div>
                <div className="text-text-muted pl-12">{'<'}fieldset{'>'}  <span className="text-accent-primary">Soru formu</span></div>
                <div className="text-text-muted pl-16">{'<'}legend{'>'}  <span className="text-text-primary">Bu sayfada yolunuzu…</span></div>
                <div className="text-text-muted pl-16">{'<'}label{'>'}  <span className="text-text-primary">Başlıklar</span></div>
                <div className="text-text-muted pl-4">{'<'}footer{'>'}  <span className="text-accent-primary">Alt bilgi</span></div>
              </div>
              <Text className="text-text-muted text-sm italic">
                Bu yapı, görsel katman olmadan da sizi taşıdı. Şimdi de taşımaya devam ediyor.
              </Text>
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              FINAL QUESTION
              ══════════════════════════════════════════════════ */}
          {(state.phase === 'image-reveal' || state.phase === 'complete') && (
            <div className="py-20 text-center border-t border-border mt-16 animate-in fade-in duration-1000">
              <Heading level="h2" className="mb-4 text-3xl">Arayüz ne zaman vardı?</Heading>
              <Text className="text-lg text-text-secondary">
                Gördüğünüzde mi, kullanabildiğinizde mi?
              </Text>

              <div className="mt-12 p-8 bg-bg-surface border border-border inline-block">
                <p className="font-mono text-sm tracking-widest uppercase text-accent-primary leading-relaxed">
                  Ekran kapalıydı.<br />
                  Arayüz hâlâ açıktı.
                </p>
              </div>

              <div className="mt-16 flex items-center justify-center gap-4 flex-wrap">
                <Button variant="outline" onClick={() => dispatch({ type: 'RESTART' })}>
                  Deneyimi Yeniden Başlat
                </Button>
                <Button onClick={() => { window.location.href = '/' }}>
                  Ana Sayfaya Dön
                </Button>
              </div>
            </div>
          )}

        </div>
      </Container>
    </Main>
  )
}
