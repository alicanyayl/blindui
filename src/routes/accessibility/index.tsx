import { createFileRoute } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { Link } from '@/components/ui/link'
import { ArrowRight, FlaskConical, BookOpen, Code2 } from 'lucide-react'

export const Route = createFileRoute('/accessibility/')({
  component: AccessibilityIndex,
  staticData: {
    title: 'Erişilebilirlik — BlindUI'
  }
})

const paths = [
  {
    icon: BookOpen,
    title: 'Öğren',
    description: 'Semantik HTML, WAI-ARIA, odak yönetimi.',
    to: '/learn',
    cta: 'Rehberler',
  },
  {
    icon: FlaskConical,
    title: 'Laboratuvar',
    description: 'Erişilebilir ve erişilemeyen desen karşılaştırmaları.',
    to: '/accessibility/lab',
    cta: 'Lab Ortamı',
  },
  {
    icon: Code2,
    title: 'Pratik',
    description: 'Klavye navigasyonu ve kod düzeltme egzersizleri.',
    to: '/practice',
    cta: 'Egzersizler',
  },
] as const

function AccessibilityIndex() {
  return (
    <Main id="main-content" className="bg-[#0A0A0A] text-bg-light min-h-screen font-mono">
      {/* Hero */}
      <section className="py-24 md:py-32 border-b-[1.5px] border-[#333] relative overflow-hidden" aria-labelledby="acc-heading">
        {/* Signal grid background */}
        <div 
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '2rem 2rem'
          }}
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="max-w-[800px]">
            <div className="text-[0.65rem] uppercase tracking-[0.2em] text-signal-amber mb-6 border border-signal-amber inline-block px-2 py-1">
              SYS.ACCESSIBILITY.MODULE
            </div>
            <h1 id="acc-heading" className="text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1] text-bg-light mb-8 tracking-tighter">
              [ERIŞILEBILIRLIK]
            </h1>
            <p className="text-[1rem] leading-[1.8] text-text-muted max-w-[60ch]">
              Web erişilebilirliği, dijital ürünlerin farklı yeteneklere, araçlara ve bağlamlara sahip tüm kullanıcılar tarafından kullanılabilmesini sağlar. Sinyal kalitesini düşüren gürültüyü tespit edin.
            </p>
          </div>
        </Container>
      </section>

      {/* Modules */}
      <section className="py-24 border-b-[1.5px] border-[#333]">
        <Container>
          <div className="max-w-[1200px]">
            <h2 className="text-[0.75rem] uppercase tracking-[0.2em] text-text-muted mb-12 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-text-muted"></span>
              Sistem Modülleri
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {paths.map((path, idx) => (
                <Link
                  key={path.to}
                  to={path.to}
                  className="group flex flex-col border-[1.5px] border-[#333] p-8 hover:border-signal-verified hover:bg-signal-verified/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-verified"
                >
                  <div className="flex justify-between items-start mb-12">
                    <div className="text-signal-verified group-hover:scale-110 transition-transform">
                      <path.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="text-[0.65rem] text-[#666] group-hover:text-signal-verified transition-colors">
                      MOD.0{idx + 1}
                    </div>
                  </div>
                  <h3 className="text-[1.25rem] text-bg-light mb-4 group-hover:text-signal-verified transition-colors uppercase tracking-tight">
                    {path.title}
                  </h3>
                  <p className="text-[0.875rem] text-text-muted leading-[1.6] flex-1">
                    {path.description}
                  </p>
                  <div className="mt-8 pt-4 border-t border-[#333] flex items-center justify-between text-[0.75rem] text-signal-verified uppercase tracking-widest font-bold">
                    <span>{path.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* WCAG Principles */}
      <section className="py-24 bg-[#050505]">
        <Container>
          <div className="max-w-[800px] space-y-8">
            <h2 className="text-[1.5rem] uppercase tracking-tight text-bg-light flex items-center gap-4">
              <span className="text-signal-amber">{'//'}</span> Temel WCAG İlkeleri
            </h2>
            <div className="p-8 border border-[#333] space-y-6">
              <p className="text-[0.9375rem] text-text-muted leading-[1.8]">
                Web Content Accessibility Guidelines (WCAG), erişilebilir içerik için dört temel ilke tanımlar: 
                <span className="text-signal-verified mx-1">Algılanabilir</span>, 
                <span className="text-signal-verified mx-1">İşletilebilir</span>, 
                <span className="text-signal-verified mx-1">Anlaşılabilir</span> ve 
                <span className="text-signal-verified mx-1">Sağlam</span>.
              </p>
              <div className="pt-6 border-t border-[#333]">
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-3 text-[0.75rem] text-signal-amber uppercase tracking-[0.1em] hover:text-bg-light transition-colors"
                >
                  Dökümantasyonu İncele <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Main>
  )
}
