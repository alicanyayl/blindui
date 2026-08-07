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
  const focusAnchorRef = useRef<HTMLDivElement>(null)

  // Direct element refs for seamless keyboard flow & focus transitions
  const linkTaskRef = useRef<HTMLAnchorElement>(null)
  const berkeleyBtnRef = useRef<HTMLButtonElement>(null)
  const imageBtnRef = useRef<HTMLButtonElement>(null)
  const kantBtnRef = useRef<HTMLButtonElement>(null)
  const husserlBtnRef = useRef<HTMLButtonElement>(null)
  const ibnBtnRef = useRef<HTMLButtonElement>(null)

  // Section refs for focus entry & scroll anchoring
  const sectionFormRef = useRef<HTMLElement>(null)
  const calibrationRef = useRef<HTMLDivElement>(null)
  const skeletonRef = useRef<HTMLDivElement>(null)
  const finalQuestionRef = useRef<HTMLDivElement>(null)

  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  const isBlackoutActive = BLACKOUT_PHASES.includes(state.phase as typeof BLACKOUT_PHASES[number])
  const isPostBlackout = ['visual-return', 'semantic-reveal', 'image-reveal', 'complete'].includes(state.phase)
  const isSkeletonVisible = state.phase === 'semantic-reveal' || state.phase === 'image-reveal' || state.phase === 'complete'

  // ── Seamless Phase Focus Management ────────────────────
  // Move focus directly to the active control of each phase so Tab & Enter flow naturally
  React.useLayoutEffect(() => {
    if (!isBlackoutActive) return

    const timer = setTimeout(() => {
      switch (state.phase) {
        case 'blackout':
        case 'link-task':
          linkTaskRef.current?.focus()
          break
        case 'berkeley-interlude':
          berkeleyBtnRef.current?.focus()
          break
        case 'image-task':
          imageBtnRef.current?.focus()
          break
        case 'kant-interlude':
          kantBtnRef.current?.focus()
          break
        case 'form-task': {
          const firstRadio = formRef.current?.querySelector('input[type="radio"]') as HTMLInputElement | null
          if (firstRadio) {
            firstRadio.focus()
          } else if (sectionFormRef.current) {
            if (!sectionFormRef.current.hasAttribute('tabindex')) {
              sectionFormRef.current.setAttribute('tabindex', '-1')
            }
            sectionFormRef.current.focus()
          }
          break
        }
        case 'husserl-interlude':
          husserlBtnRef.current?.focus()
          break
        case 'ibn-arabi-interlude':
          ibnBtnRef.current?.focus()
          break
        default:
          focusAnchorRef.current?.focus()
          break
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [state.phase, isBlackoutActive])

  // ── Scroll Anchoring for Major Transitions ─────────────
  useEffect(() => {
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

    if (state.phase === 'calibration' && calibrationRef.current) {
      calibrationRef.current.scrollIntoView({ behavior: scrollBehavior, block: 'center' })
    } else if (state.phase === 'semantic-reveal' && skeletonRef.current) {
      skeletonRef.current.scrollIntoView({ behavior: scrollBehavior, block: 'start' })
    } else if ((state.phase === 'image-reveal' || state.phase === 'complete') && finalQuestionRef.current) {
      finalQuestionRef.current.scrollIntoView({ behavior: scrollBehavior, block: 'center' })
    }
  }, [state.phase, prefersReducedMotion])

  // ── Guided Mode Narration ─────────────────────────────
  useEffect(() => {
    if (state.mode !== 'guided') return

    const messages: Partial<Record<string, string>> = {
      'calibration': 'Sayfayı görüyorsunuz. Aşağıya kaydırın, metni okuyun. Hazır olduğunuzda "Görsel Katmanı Kaldır" butonuna basın.',
      'blackout': 'Görsel katman çekildi. Tab tuşu ile veya H, K, F tuşlarıyla gezinebilirsiniz.',
      'berkeley-interlude': 'Berkeley: Görmediğiniz şey ortadan kalktı mı?',
      'kant-interlude': 'Kant: Görüntünün kendisine mi sahiptiniz, yoksa görünüşüne mi?',
      'husserl-interlude': 'Husserl: Sayfa değişmedi, ama veriliş tarzı değişti.',
      'ibn-arabi-interlude': 'İbnü\'l-Arabî: Görünen çekildi, ama ardındaki düzen çekilmedi.',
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
      }, prefersReducedMotion ? 100 : 2500)
    } else if (transitions[current]) {
      dispatch({ type: 'SET_PHASE', payload: transitions[current] as typeof state.phase })
    }
  }

  const transitionDuration = prefersReducedMotion ? '0s' : '2s'

  return (
    <Main id="main-content" ref={mainRef} tabIndex={-1} className="relative min-h-screen outline-none">

      {/* ── Stable Focus Entry Anchor ── */}
      <div
        id="experience-focus-anchor"
        ref={focusAnchorRef}
        tabIndex={-1}
        className="sr-only outline-none"
        aria-label="BlindUI Deneyim Alanı"
      />

      {/* ══════════════════════════════════════════════════════
          BLACKOUT OVERLAY — pointer-intercepting cover
          ══════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        data-testid="blackout-overlay"
        className="fixed inset-0 z-[9999] transition-all"
        style={{
          backgroundColor: '#000',
          opacity: isBlackoutActive ? 1 : 0,
          pointerEvents: isBlackoutActive ? 'all' : 'none',
          transitionDuration,
        }}
        onClick={(e) => {
          if (isBlackoutActive) {
            e.stopPropagation()
            e.preventDefault()
          }
        }}
      />

      {/* ══════════════════════════════════════════════════════
          GUIDED MODE TRANSCRIPT & EDUCATIONAL HELP BANNER
          ══════════════════════════════════════════════════════ */}
      {state.mode === 'guided' && (
        <div
          aria-live="polite"
          className="fixed bottom-0 left-0 right-0 p-4 bg-[#111] text-accent-primary z-[10000] font-mono text-sm border-t border-accent-primary/30 flex flex-col md:flex-row items-center justify-between gap-2 px-6"
        >
          <div className="text-center md:text-left">
            {isSpeaking ? currentTranscript : 'Kılavuzlu Mod aktif. Gezinmek için Tab, H (Başlık), K (Bağlantı), F (Form) tuşlarını kullanın.'}
          </div>
          <div className="text-xs text-text-muted uppercase tracking-widest shrink-0">
            [ H: Başlık | K: Bağlantı | F: Form | Tab: Odak | ESC: Çıkış ]
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          VISUALLY HIDDEN SEMANTIC GUIDANCE (sr-only)
          ══════════════════════════════════════════════════════ */}
      <div className="sr-only" aria-live="polite">
        {state.phase === 'blackout' && (
          <p>Görsel katman gizlendi. Klavye ile ilerleyin. Sayfada başlıklar, bağlantılar ve bir form bulunuyor. Tab ile ilerleyin.</p>
        )}
        {state.phase === 'link-task' && (
          <p>Bağlantıyı buldunuz. Enter basarak devam edin.</p>
        )}
        {state.phase === 'image-task' && (
          <p>Görsel bölümündesiniz. Görselin alt açıklaması mevcut. İlerlemek için Devam butonuna basın.</p>
        )}
        {state.phase === 'form-task' && (
          <p>Form bölümündesiniz. Soruyu yanıtlayın ve Yanıtı Gönder butonuna basın.</p>
        )}
      </div>

      <Container className="relative z-10 pt-24 pb-48">

        {/* ── STAGE 12: Pre-blackout Layered Typography & Perceptual Resolution ── */}
        {!isBlackoutActive && !isPostBlackout && (
          <div className="absolute inset-0 pointer-events-none hidden md:block overflow-hidden" aria-hidden="true">
            <div
              className="absolute top-[10%] -left-[3%] text-[9rem] font-bold leading-none tracking-tighter select-none font-display"
              style={{ color: 'var(--color-bg-surface-hover)', opacity: 0.08 }}
            >
              AR AY ÜZ
            </div>
            <div
              className="absolute top-[40%] -right-[2%] text-[9rem] font-bold leading-none tracking-tighter select-none font-display"
              style={{ color: 'var(--color-bg-surface-hover)', opacity: 0.08 }}
            >
              YAPI METİN
            </div>
          </div>
        )}

        <div className="max-w-2xl mx-auto space-y-24">

          {/* ══════════════════════════════════════════════════
              HEADER / H1 (With STAGE 11 Semantic Skeleton Badge)
              ══════════════════════════════════════════════════ */}
          <header className={`space-y-6 relative pt-8 scroll-mt-24 ${isSkeletonVisible ? 'border border-accent-primary/30 p-6 relative' : ''}`}>
            {isSkeletonVisible && (
              <span className="absolute -top-3 left-4 font-mono text-[0.65rem] uppercase tracking-widest text-accent-primary bg-bg-base px-2 py-0.5 border border-accent-primary/40 select-none" aria-hidden="true">
                [HEADER · H1]
              </span>
            )}
            <div className="absolute -left-6 md:-left-10 top-0 bottom-0 w-[3px] bg-accent-primary/20" aria-hidden="true" />
            <Heading level="h1" className="text-4xl md:text-5xl tracking-tight leading-[1.15]">
              Arayüzün Katmanları
            </Heading>
            <Text className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-[52ch]">
              Bir web arayüzü, piksellerin ekrana çizilmesinden çok daha fazlasıdır.
              Piksellerin altında, bilgi mimarisi ve semantik bir sözleşme yatar.
            </Text>
          </header>

          {/* ══════════════════════════════════════════════════
              SECTION 1: Link Task (With STAGE 11 Skeleton Badge)
              ══════════════════════════════════════════════════ */}
          <section aria-labelledby="section-link" className={`outline-none scroll-mt-24 ${isSkeletonVisible ? 'border border-accent-primary/30 p-6 relative' : ''}`}>
            {isSkeletonVisible && (
              <span className="absolute -top-3 left-4 font-mono text-[0.65rem] uppercase tracking-widest text-accent-primary bg-bg-base px-2 py-0.5 border border-accent-primary/40 select-none" aria-hidden="true">
                [SECTION: H2 + LINK]
              </span>
            )}
            <Heading level="h2" id="section-link" className="mb-4">Algı Üzerine</Heading>
            <Text className="mb-4 leading-relaxed">
              Web tasarımında yaygın bir hata, etkileşimi yalnızca görme eylemine bağlamaktır.
              Bir bağlantının mavi ve altı çizili olması, onun var olmasını sağlayan şey değildir.
              Onu var kılan şey, anlamsal ilişkisidir.
            </Text>
            {/* Restrained Humour 1 */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Aşağıdaki bağlantı "buraya tıklayın" demiyor. Çünkü biz burada medeniyiz.)
            </Text>
            <a
              ref={linkTaskRef}
              href="#algi-notu"
              onClick={handleLinkTask}
              className="inline-block border border-border px-6 py-3 font-medium transition-colors hover:bg-bg-surface-hover focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-bg-base"
            >
              Algı üzerine kısa not
            </a>
          </section>

          {/* ── Berkeley Interlude (STAGE 14 Copy Polish) ── */}
          {state.phase === 'berkeley-interlude' && (
            <section aria-label="George Berkeley düşüncesi" className="outline-none py-10 border-l-2 border-accent-primary/50 pl-8 my-8 bg-bg-surface/50 p-6">
              <Text className="text-xs uppercase tracking-widest font-mono text-accent-primary mb-3">George Berkeley</Text>
              <Text className="text-xl leading-relaxed mb-3 font-serif italic">
                Görmediğiniz şey az önce ortadan kalktı mı?
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6 text-sm md:text-base">
                Berkeley, algılanmayan nesnelerin varlığını Tanrı'nın sürekli algısıyla açıklıyordu.
                Web'de ise başka bir süreklilik var: anlamsal kod. Siz görmeseniz de yapı var olmaya devam eder.
              </Text>
              <Button
                ref={berkeleyBtnRef}
                onClick={() => handleInterludeNext('berkeley-interlude')}
                variant="outline"
                size="sm"
                aria-label="Devam et"
              >
                Devam →
              </Button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              SECTION 2: Central Image (STAGE 7 & STAGE 8 - 3 Genuine Visual States)
              ══════════════════════════════════════════════════ */}
          <section aria-labelledby="section-image" className={`outline-none scroll-mt-24 ${isSkeletonVisible ? 'border border-accent-primary/30 p-6 relative' : ''}`}>
            {isSkeletonVisible && (
              <span className="absolute -top-3 left-4 font-mono text-[0.65rem] uppercase tracking-widest text-accent-primary bg-bg-base px-2 py-0.5 border border-accent-primary/40 select-none" aria-hidden="true">
                [FIGURE: LOCAL SVG ARTWORK + ALT]
              </span>
            )}
            <Heading level="h2" id="section-image" className="mb-4">Görselin Ötesi</Heading>
            <Text className="mb-4 leading-relaxed">
              Bir görselin alt açıklaması, onun "ikincil temsili" değildir.
              Yapısal olarak, alt açıklaması olan bir görsel zaten iki katmanda var olan bir nesnedir.
            </Text>
            {/* Restrained Humour 2 */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Bu görselin alt açıklaması "resim" yazmıyor. O da ayrı bir medeniyet işareti.)
            </Text>

            {/* STAGE 7: Local SVG Artwork with 3 Distinct Visual States (STAGE 8) */}
            <div
              data-testid="experience-image-container"
              data-image-state={state.phase === 'image-reveal' || state.phase === 'complete' ? 'revealed' : (isPostBlackout ? 'black-masked' : 'visible')}
              className="w-full aspect-[4/3] bg-bg-surface border border-border overflow-hidden relative shadow-lg"
            >
              {/* Local SVG artwork asset */}
              <img
                src="/experience/gallery-artwork.svg"
                alt="Mimari bir galeri koridoru. Derinlikte tek bir ışık kapısına doğru uzanan perspektif çizgileri ve ön planda süzülen katmanlı altın çerçeveler. Sol ve sağ duvarda saydam mimari paneller yer alıyor."
                className="w-full h-full object-cover transition-opacity duration-700"
                style={{
                  opacity: state.phase === 'image-reveal' || state.phase === 'complete' ? 0.95 : (isPostBlackout ? 0 : (isBlackoutActive ? 0 : 0.9)),
                }}
              />

              {/* State B: Deliberate Pure Black Rectangle Mask */}
              {isPostBlackout && state.phase !== 'image-reveal' && state.phase !== 'complete' && (
                <div
                  data-testid="black-image-mask"
                  className="absolute inset-0 bg-[#000] flex flex-col items-center justify-center p-6 text-center"
                  aria-hidden="true"
                >
                  <div className="w-12 h-12 border border-accent-primary/40 rounded-full flex items-center justify-center mb-3">
                    <span className="w-2 h-2 bg-accent-primary rounded-full" />
                  </div>
                  <Text className="font-mono text-xs uppercase tracking-widest text-accent-primary">
                    Görsel Katman Maskelendi
                  </Text>
                </div>
              )}
            </div>

            {/* Image reveal prompt for State B -> State C */}
            {(state.phase === 'visual-return' || state.phase === 'semantic-reveal') && (
              <div className="mt-6 p-6 border border-accent-primary/30 bg-bg-surface">
                <Text className="mb-4 text-text-secondary leading-relaxed">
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
                <Button
                  ref={imageBtnRef}
                  onClick={handleImageContinue}
                  variant="outline"
                  size="sm"
                  aria-label="Devam et"
                >
                  Devam →
                </Button>
              </div>
            )}
          </section>

          {/* ── Kant Interlude (STAGE 14 Copy Polish) ── */}
          {state.phase === 'kant-interlude' && (
            <section aria-label="Immanuel Kant düşüncesi" className="outline-none py-10 border-l-2 border-accent-primary/50 pl-8 my-8 bg-bg-surface/50 p-6">
              <Text className="text-xs uppercase tracking-widest font-mono text-accent-primary mb-3">Immanuel Kant</Text>
              <Text className="text-xl leading-relaxed mb-3 font-serif italic">
                Az önce görüntünün kendisine mi sahiptiniz, yoksa görünüşüne mi?
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6 text-sm md:text-base">
                Kant, şeylerin bize görünüşü (görüngü) ile kendinde şey arasındaki ayrımı vurgular.
                Web arayüzünün görsel yüzeyi, yapının tek temsil biçimidir — kendisi değildir.
              </Text>
              <Button
                ref={kantBtnRef}
                onClick={() => handleInterludeNext('kant-interlude')}
                variant="outline"
                size="sm"
                aria-label="Devam et"
              >
                Devam →
              </Button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              SECTION 3: Form Task (With STAGE 11 Skeleton Badge)
              ══════════════════════════════════════════════════ */}
          <section ref={sectionFormRef} tabIndex={-1} aria-labelledby="section-form" className={`outline-none scroll-mt-24 ${isSkeletonVisible ? 'border border-accent-primary/30 p-6 relative' : ''}`}>
            {isSkeletonVisible && (
              <span className="absolute -top-3 left-4 font-mono text-[0.65rem] uppercase tracking-widest text-accent-primary bg-bg-base px-2 py-0.5 border border-accent-primary/40 select-none" aria-hidden="true">
                [FORM: FIELDSET + RADIOS + SUBMIT]
              </span>
            )}
            <Heading level="h2" id="section-form" className="mb-4">Sistem ile İletişim</Heading>
            {/* Restrained Humour 3 */}
            <Text className="text-sm text-text-muted mb-6 italic">
              (Bu formda "Lütfen tüm alanları doldurunuz" yazan işe yaramaz bir uyarı yok. Burada her şey zaten etiketli.)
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
                        className="w-4 h-4 accent-accent-primary cursor-pointer"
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

          {/* ── Husserl Interlude (STAGE 14 Copy Polish) ── */}
          {state.phase === 'husserl-interlude' && (
            <section aria-label="Edmund Husserl düşüncesi" className="outline-none py-10 border-l-2 border-accent-primary/50 pl-8 my-8 bg-bg-surface/50 p-6">
              <Text className="text-xs uppercase tracking-widest font-mono text-accent-primary mb-3">Edmund Husserl</Text>
              <Text className="text-xl leading-relaxed mb-3 font-serif italic">
                Sayfa değişmedi.
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6 text-sm md:text-base">
                Ama onun bilincinize veriliş tarzı değişti. Husserl'in yönelimsellik kavramında olduğu gibi:
                aynı nesne, farklı bir algı kipiyle yeniden kuruldu.
              </Text>
              <Button
                ref={husserlBtnRef}
                onClick={() => handleInterludeNext('husserl-interlude')}
                variant="outline"
                size="sm"
                aria-label="Devam et"
              >
                Devam →
              </Button>
            </section>
          )}

          {/* ── İbnü'l-Arabî Interlude (STAGE 14 Copy Polish) ── */}
          {state.phase === 'ibn-arabi-interlude' && (
            <section aria-label="İbnü'l-Arabî düşüncesi" className="outline-none py-10 border-l-2 border-accent-primary/50 pl-8 my-8 bg-bg-surface/50 p-6">
              <Text className="text-xs uppercase tracking-widest font-mono text-accent-primary mb-3">İbnü'l-Arabî</Text>
              <Text className="text-xl leading-relaxed mb-3 font-serif italic">
                Görünen çekildi.
              </Text>
              <Text className="text-text-secondary leading-relaxed mb-6 text-sm md:text-base">
                Ama ardındaki düzen çekilmedi. Zahir gizlendiğinde bâtın ortadan kalkmaz.
                Yapı, yalnızca görünür olmak için orada değildi.
              </Text>
              <Button
                ref={ibnBtnRef}
                onClick={() => handleInterludeNext('ibn-arabi-interlude')}
                variant="outline"
                size="sm"
                aria-label="Son adım"
              >
                Devam →
              </Button>
            </section>
          )}

          {/* ══════════════════════════════════════════════════
              CALIBRATION TRIGGER (Calibration Phase Only)
              ══════════════════════════════════════════════════ */}
          {state.phase === 'calibration' && (
            <div ref={calibrationRef} className="py-16 text-center border-t border-border mt-16 scroll-mt-24">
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
              STAGE 11: SEMANTIC SKELETON STRUCTURAL MAP
              ══════════════════════════════════════════════════ */}
          {isSkeletonVisible && (
            <div ref={skeletonRef} className="py-12 space-y-6 scroll-mt-24">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-accent-primary rounded-full animate-pulse" />
                <Heading level="h2" className="text-2xl">Yapının Haritası</Heading>
              </div>
              <Text className="text-text-secondary leading-relaxed">
                Az önce bu sayfanın yüzeyini gördünüz, sonra görmeden kullandınız.
                Aşağıdaki harita, sizi taşıyan semantik iskeletin gerçek katmanlarını gösterir:
              </Text>
              <div className="font-mono text-xs md:text-sm space-y-2.5 p-6 border border-accent-primary/40 bg-bg-surface/80 rounded" role="presentation" aria-hidden="true">
                <div className="text-text-muted">{'<'}nav{'>'}  <span className="text-accent-primary font-semibold">Ana Gezinme</span></div>
                <div className="text-text-muted pl-4">{'<'}main id="main-content"{'>'}  <span className="text-accent-primary font-semibold">Erişilebilir Ana İçerik</span></div>
                <div className="text-text-muted pl-8">{'<'}header{'>'}  <span className="text-text-primary">Arayüzün Katmanları (H1)</span></div>
                <div className="text-text-muted pl-8">{'<'}section aria-labelledby="section-link"{'>'}</div>
                <div className="text-text-muted pl-12">{'<'}h2{'>'}  <span className="text-text-primary">Algı Üzerine</span></div>
                <div className="text-text-muted pl-12">{'<'}a href="#algi-notu"{'>'}  <span className="text-accent-primary">Algı üzerine kısa not</span></div>
                <div className="text-text-muted pl-8">{'<'}section aria-labelledby="section-image"{'>'}</div>
                <div className="text-text-muted pl-12">{'<'}h2{'>'}  <span className="text-text-primary">Görselin Ötesi</span></div>
                <div className="text-text-muted pl-12">{'<'}img alt="..."{'>'}  <span className="text-accent-primary">Mimari galeri koridoru &amp; katmanlı çerçeveler</span></div>
                <div className="text-text-muted pl-8">{'<'}section aria-labelledby="section-form"{'>'}</div>
                <div className="text-text-muted pl-12">{'<'}h2{'>'}  <span className="text-text-primary">Sistem ile İletişim</span></div>
                <div className="text-text-muted pl-12">{'<'}fieldset{'>'}</div>
                <div className="text-text-muted pl-16">{'<'}legend{'>'}  <span className="text-text-primary">Bu sayfada yolunuzu…</span></div>
                <div className="text-text-muted pl-16">{'<'}input type="radio"{'>'}  <span className="text-accent-primary">Seçenekler &amp; Etiketler</span></div>
                <div className="text-text-muted pl-4">{'<'}footer{'>'}  <span className="text-accent-primary font-semibold">Alt Bilgi</span></div>
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              STAGE 10: CLEAN FINAL COMPOSITION (No Leakage)
              ══════════════════════════════════════════════════ */}
          {(state.phase === 'image-reveal' || state.phase === 'complete') && (
            <div ref={finalQuestionRef} className="py-20 text-center border-t border-border mt-16 scroll-mt-24">
              <Heading level="h2" className="mb-4 text-3xl md:text-4xl">Arayüz ne zaman vardı?</Heading>
              <Text className="text-xl text-text-secondary mb-8">
                Gördüğünüzde mi, kullanabildiğinizde mi?
              </Text>

              <div className="p-8 bg-bg-surface border border-accent-primary/40 inline-block rounded my-6 shadow-xl">
                <p className="font-mono text-sm tracking-widest uppercase text-accent-primary leading-relaxed font-semibold">
                  EKRAN KAPALIYDI.<br />
                  ARAYÜZ HÂLÂ AÇIKTI.
                </p>
              </div>

              <div className="mt-12 flex items-center justify-center gap-4 flex-wrap">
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
