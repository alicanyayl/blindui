import { useState, useRef, useEffect } from 'react'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'
import { getPracticeById } from '@/content/practices'
import { ChevronLeft, CheckCircle2, RotateCcw } from 'lucide-react'

export const Route = createFileRoute('/practice/$practiceId')({
  component: PracticeExercise,
  loader: ({ params }) => {
    const practice = getPracticeById(params.practiceId)
    if (!practice) throw notFound()
    return { practice }
  }
})

import type { Practice } from '@/content/types'

function PracticeExercise() {
  const { practice } = Route.useLoaderData()
  return <PracticeExerciseInner key={practice.id} practice={practice} />
}

function PracticeExerciseInner({ practice }: { practice: Practice }) {
  const [isSuccess, setIsSuccess] = useState(false)
  const [restartCount, setRestartCount] = useState(0)
  const successRef = useRef<HTMLDivElement>(null)

  const isUserPractice = practice.category.includes('Kullanıcı Pratiği')

  // Move focus to success message when successful
  useEffect(() => {
    if (isSuccess && successRef.current) {
      successRef.current.focus()
    }
  }, [isSuccess])

  // Exercise components injected based on the practice ID
  const renderExercise = () => {
    switch (practice.id) {
      case 'navigate-headings':
        return <NavigateHeadingsExercise onComplete={() => setIsSuccess(true)} resetCount={restartCount} />
      case 'form-labels':
        return <FormLabelsExercise onComplete={() => setIsSuccess(true)} resetCount={restartCount} />
      case 'alt-text':
        return <AltTextExercise onComplete={() => setIsSuccess(true)} resetCount={restartCount} />
      default:
        return (
          <div className="p-4 text-text-secondary text-sm border border-border rounded-sm">
            Bu egzersiz henüz uygulanmadı. Yakında eklenecek.
          </div>
        )
    }
  }

  return (
    <Main id="main-content" className={isUserPractice ? "bg-bg-light min-h-screen" : "bg-text-inverse min-h-screen text-bg-light"}>
      <section className={`py-12 border-b ${isUserPractice ? 'border-border-light bg-bg-surface' : 'border-text-inverse-muted/30 bg-text-inverse'}`}>
        <Container>
          <div className="max-w-3xl mx-auto">
            <Link 
              to="/practice" 
              className={`inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] mb-8 transition-colors ${isUserPractice ? 'text-text-inverse-muted hover:text-signal-amber' : 'text-text-muted hover:text-signal-verified'}`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Pratik Merkezine Dön
            </Link>
            
            <h1 className={`font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.05] mb-4 ${isUserPractice ? 'text-text-inverse' : 'text-bg-light'}`}>
              {practice.title}
            </h1>
            <p className={`text-[1.125rem] leading-[1.7] ${isUserPractice ? 'text-text-inverse-muted' : 'text-text-muted'}`}>
              {practice.instructions}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* The actual sandbox for the exercise */}
            <div className={`p-8 relative ${isUserPractice ? 'bg-bg-paper border border-border-light' : 'bg-[#111] border border-text-inverse-muted/30'}`}>
              <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-mono uppercase tracking-widest ${isUserPractice ? 'bg-signal-amber text-bg-primary' : 'bg-signal-verified text-[#111]'}`}>
                {isUserPractice ? 'Deneyim Alanı' : 'Kod Alanı'}
              </div>
              <div className="mt-8">
                {renderExercise()}
              </div>
            </div>

            {/* Success Feedback */}
            {isSuccess && (
              <div 
                ref={successRef}
                tabIndex={-1}
                className={`mt-8 p-8 border outline-none focus-visible:ring-2 ${isUserPractice ? 'bg-signal-verified/10 border-signal-verified focus-visible:ring-signal-verified' : 'bg-signal-verified/20 border-signal-verified focus-visible:ring-signal-verified'}`}
              >
                <div className="flex gap-4">
                  <CheckCircle2 className="h-8 w-8 text-signal-verified shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className={`font-display text-[1.5rem] mb-2 ${isUserPractice ? 'text-text-inverse' : 'text-bg-light'}`}>Başarılı!</h3>
                    <p className={`mb-6 leading-[1.6] ${isUserPractice ? 'text-text-inverse-muted' : 'text-text-muted'}`}>{practice.successMessage}</p>
                    <button 
                      onClick={() => {
                        setIsSuccess(false)
                        setRestartCount(c => c + 1)
                      }}
                      className={`inline-flex items-center justify-center gap-2 px-6 py-3 font-medium transition-colors border-[1.5px] ${isUserPractice ? 'border-border-light text-text-inverse hover:border-signal-amber' : 'border-text-inverse-muted text-bg-light hover:border-signal-verified'}`}
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" /> Yeniden Başla
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </Main>
  )
}

// -------------------------------------------------------------
// Interactive Exercise Components
// -------------------------------------------------------------

function NavigateHeadingsExercise({ onComplete, resetCount = 0 }: { onComplete: () => void, resetCount?: number }) {
  const [started, setStarted] = useState(false)
  const [activated, setActivated] = useState(false)
  const startRef = useRef<HTMLButtonElement>(null)
  const documentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (started && documentRef.current) {
      documentRef.current.focus()
    }
  }, [started])
  
  useEffect(() => {
    if (resetCount > 0) {
      setTimeout(() => setActivated(false), 0)
    }
  }, [resetCount])

  const handleTargetActivate = () => {
    setActivated(true)
    onComplete()
  }

  const handleRestart = () => {
    setStarted(false)
    setActivated(false)
    setTimeout(() => startRef.current?.focus(), 50)
  }

  return (
    <div className="space-y-6">
      {!started ? (
        <div className="space-y-6">
          <div className="p-6 border-[1.5px] border-signal-amber/30 bg-signal-amber/5 space-y-4">
            <p className="font-medium text-text-inverse">Göreviniz:</p>
            <ol className="space-y-3 pl-5 list-decimal text-[0.9375rem] text-text-inverse-muted">
              <li>Aşağıdaki belgeye gidin ve <kbd className="px-1.5 py-0.5 bg-bg-light border border-border-light rounded-sm font-mono text-xs text-text-inverse">Tab</kbd> tuşunu kullanarak gezinin.</li>
              <li>Yalnızca klavyeyi kullanarak başlıkları ve içeriği keşfedin.</li>
              <li>En alttaki <strong>"Hedef Butonu"</strong>nu bulun ve Enter ile etkinleştirin.</li>
            </ol>
          </div>

          <button
            ref={startRef}
            onClick={() => setStarted(true)}
            className="inline-flex items-center justify-center h-[3rem] px-7 bg-signal-amber text-bg-primary font-medium hover:brightness-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Egzersize Başla →
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border-light pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-text-inverse-muted">Aktif Deneyim Belgesi</span>
            <button
              onClick={handleRestart}
              className="text-[0.875rem] font-medium text-text-inverse-muted hover:text-signal-amber transition-colors"
              aria-label="Egzersizi yeniden başlat"
            >
              İptal Et
            </button>
          </div>

          <div
            ref={documentRef}
            tabIndex={-1}
            className="p-8 border border-border-light bg-bg-light space-y-8 outline-none focus-visible:ring-2 focus-visible:ring-signal-amber shadow-sm"
            aria-label="Egzersiz belgesi — başlangıç noktası"
          >
            <div className="space-y-3">
              <h2 className="font-display text-[2rem] font-normal text-text-inverse outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Erişilebilirlik Nedir?
              </h2>
              <p className="text-[1rem] leading-[1.7] text-text-inverse-muted outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Erişilebilirlik, dijital ürünlerin farklı yeteneklere sahip tüm kullanıcılar
                tarafından kullanılabilmesini sağlayan bir tasarım ve geliştirme disiplinidir.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-[1.5rem] font-normal text-text-inverse outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Ekran Okuyucular
              </h3>
              <p className="text-[1rem] leading-[1.7] text-text-inverse-muted outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Ekran okuyucular, ekrandaki içeriği sese veya Braille çıktısına dönüştüren yardımcı
                teknolojilerdir. Kullanıcılar sayfada başlıklara, bağlantılara ve form
                öğelerine doğrudan atlayabilir.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-[1.5rem] font-normal text-text-inverse outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Semantik HTML
              </h3>
              <p className="text-[1rem] leading-[1.7] text-text-inverse-muted outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Anlamlı HTML etiketleri (h1, h2, nav, main, button, label) tarayıcıya ve yardımcı
                teknolojilere içeriğin yapısı ve rolü hakkında bilgi verir.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-[2rem] font-normal text-text-inverse outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Neden Önemli?
              </h2>
              <p className="text-[1rem] leading-[1.7] text-text-inverse-muted outline-none focus-visible:ring-2 focus-visible:ring-signal-amber" tabIndex={0}>
                Dünya genelinde 1 milyardan fazla kişi bir tür engellilikle yaşamaktadır.
                Erişilebilir bir web, tüm bu kullanıcılara eşit erişim imkânı sunar.
              </p>
            </div>

            <div className="pt-8 border-t border-border-light">
              {!activated ? (
                <button
                  onClick={handleTargetActivate}
                  className="inline-flex items-center justify-center h-[3rem] px-7 bg-text-inverse text-bg-light font-medium hover:bg-text-inverse/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-amber focus-visible:ring-offset-2"
                  aria-label="Hedef Butonu — Egzersizi tamamlamak için etkinleştirin"
                >
                  Hedef Butonu — Etkinleştir
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 text-signal-verified font-medium">
                  <CheckCircle2 className="h-5 w-5" /> Etkinleştirildi
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FormLabelsExercise({ onComplete }: { onComplete: () => void, resetCount?: number }) {
  // We simulate a bad state where the label lacks `htmlFor` and input lacks `id`
  // The user will "fix" it using buttons for this prototype.
  const [isFixed, setIsFixed] = useState(false)

  const handleFix = () => {
    setIsFixed(true)
    onComplete()
  }

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed border-border rounded-sm">
        {/* The DOM representation */}
        <div className="mb-4">
          {isFixed ? (
            <label htmlFor="name-input" className="block text-sm font-medium text-text-primary mb-1">Adınız</label>
          ) : (
            <span className="block text-sm font-medium text-text-primary mb-1">Adınız</span>
          )}
          <input 
            id={isFixed ? "name-input" : undefined}
            type="text" 
            className="w-full px-3 py-2 bg-bg-surface border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-focus-ring"
            placeholder="Ali Yılmaz"
          />
        </div>

        {/* Code representation */}
        <div className="bg-[#1e1e1e] p-4 rounded-sm text-sm font-mono text-gray-300 overflow-x-auto">
          {isFixed ? (
            <>
              <div className="text-green-400">{'<label htmlFor="name-input">'}Adınız{'</label>'}</div>
              <div>{'<input type="text" '} <span className="text-green-400">id="name-input"</span> {'>'}</div>
            </>
          ) : (
            <>
              <div>{'<span>'}Adınız{'</span>'}</div>
              <div>{'<input type="text">'}</div>
            </>
          )}
        </div>
      </div>

      {!isFixed && (
        <Button onClick={handleFix} variant="secondary">
          htmlFor ve id özniteliklerini ekle
        </Button>
      )}
    </div>
  )
}

function AltTextExercise({ onComplete }: { onComplete: () => void, resetCount?: number }) {
  const [isFixed, setIsFixed] = useState(false)

  const handleFix = () => {
    setIsFixed(true)
    onComplete()
  }

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed border-border rounded-sm flex flex-col items-center">
        {/* The DOM representation */}
        <div className="mb-8">
          <button 
            className="p-3 bg-bg-surface border border-border hover:bg-bg-subtle transition-colors rounded-sm focus:outline-none focus:ring-2 focus:ring-focus-ring"
            aria-label={isFixed ? "Sitede Arama Yap" : undefined}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
        </div>

        {/* Code representation */}
        <div className="bg-[#1e1e1e] p-4 rounded-sm text-sm font-mono text-gray-300 w-full overflow-x-auto">
          {isFixed ? (
            <>
              <div>{'<button '} <span className="text-green-400">aria-label="Sitede Arama Yap"</span> {'>'}</div>
              <div className="pl-4">{'<svg aria-hidden="true">...</svg>'}</div>
              <div>{'</button>'}</div>
            </>
          ) : (
            <>
              <div>{'<button>'}</div>
              <div className="pl-4">{'<svg>...</svg>'}</div>
              <div>{'</button>'}</div>
            </>
          )}
        </div>
      </div>

      {!isFixed && (
        <Button onClick={handleFix} variant="secondary">
          Butona aria-label ekle
        </Button>
      )}
    </div>
  )
}
