import { createFileRoute, Link } from '@tanstack/react-router'
import { Container, Main } from '@/components/ui/layout'
import { GUIDES } from '@/content/guides'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <Main id="main-content" className="flex flex-col min-h-screen">
      {/* Hero Section (Signal Architecture aesthetic) */}
      <section className="relative z-10 flex flex-col justify-between bg-bg-primary px-8 py-12 lg:px-16 lg:py-16">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <h1 className="text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.95] tracking-tighter text-text-primary uppercase max-w-[10ch]">
              Görseli <br /> <span className="text-signal-amber">Çıkarın.</span>
            </h1>
            
            <div className="flex gap-12 md:gap-16">
              <div className="flex flex-col gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#888]">
                <strong className="font-display text-[2.5rem] font-light leading-none text-text-primary">4</strong>
                Platform Modülü
              </div>
              <div className="flex flex-col gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#888]">
                <strong className="font-display text-[2.5rem] font-light leading-none text-text-primary">{GUIDES.length}</strong>
                Öğrenme Rehberi
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8">
            <p className="text-[0.75rem] italic leading-[1.7] text-[#888]">
              Görsel katman arayüzün yalnızca bir temsilidir. Görsel katman çekildiğinde; semantik yapı, anlam ve etkileşim kullanılabilir olmaya devam eder.
            </p>
          </div>
        </div>
      </section>

      {/* Intent Navigation Layer - Light Surface */}
      <section className="bg-bg-light border-t-4 border-signal-amber py-16 lg:py-28" aria-labelledby="intent-heading">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
            
            <div className="flex flex-col justify-start pt-2">
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-4">
                Nereye gitmek istiyorsunuz?
              </div>
              <h2 id="intent-heading" className="font-display text-[2rem] font-light leading-[1.2] text-text-inverse lg:text-[2.5rem]">
                <span className="font-serif italic text-text-muted block mb-2">Sinyalden</span>
                Anlama Giden Yol
              </h2>
            </div>
            
            <div className="flex flex-col gap-px border-[1.5px] border-border-light bg-border-light">
              
              <Link to="/experience" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 bg-bg-light p-7 hover:bg-signal-verified/10 transition-colors">
                <div className="font-mono text-[0.8125rem] font-bold text-text-muted group-hover:text-signal-verified transition-colors">01</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.0625rem] font-semibold text-text-inverse group-hover:text-signal-verified transition-colors">Erişilebilirliği Deneyimle</h3>
                  <p className="text-[0.875rem] text-text-inverse-muted leading-[1.55]">Görsel katman kaldırıldığında semantik yapının nasıl kaldığını görün.</p>
                </div>
                <div className="text-[1.125rem] text-text-muted group-hover:text-signal-verified transition-colors">→</div>
              </Link>

              <Link to="/learn" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 bg-bg-light p-7 hover:bg-signal-verified/10 transition-colors">
                <div className="font-mono text-[0.8125rem] font-bold text-text-muted group-hover:text-signal-verified transition-colors">02</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.0625rem] font-semibold text-text-inverse group-hover:text-signal-verified transition-colors">Ekran Okuyucu Kullanımı</h3>
                  <p className="text-[0.875rem] text-text-inverse-muted leading-[1.55]">İnterneti ekran okuyucu ile nasıl kullanacağınızı öğrenin.</p>
                </div>
                <div className="text-[1.125rem] text-text-muted group-hover:text-signal-verified transition-colors">→</div>
              </Link>

              <Link to="/learn" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 bg-bg-light p-7 hover:bg-signal-verified/10 transition-colors">
                <div className="font-mono text-[0.8125rem] font-bold text-text-muted group-hover:text-signal-verified transition-colors">03</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.0625rem] font-semibold text-text-inverse group-hover:text-signal-verified transition-colors">Erişilebilir Arayüz Geliştirme</h3>
                  <p className="text-[0.875rem] text-text-inverse-muted leading-[1.55]">Semantik HTML, WAI-ARIA ve erişilebilir bileşenler için teknik rehberler.</p>
                </div>
                <div className="text-[1.125rem] text-text-muted group-hover:text-signal-verified transition-colors">→</div>
              </Link>

              <Link to="/tools" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 bg-bg-light p-7 hover:bg-signal-verified/10 transition-colors">
                <div className="font-mono text-[0.8125rem] font-bold text-text-muted group-hover:text-signal-verified transition-colors">04</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.0625rem] font-semibold text-text-inverse group-hover:text-signal-verified transition-colors">Kısayol Veritabanı</h3>
                  <p className="text-[0.875rem] text-text-inverse-muted leading-[1.55]">Ekran okuyucular için temel komut listesi.</p>
                </div>
                <div className="text-[1.125rem] text-text-muted group-hover:text-signal-verified transition-colors">→</div>
              </Link>

              <Link to="/site-check" className="group grid grid-cols-[3rem_1fr_auto] items-center gap-6 bg-bg-light p-7 hover:bg-signal-verified/10 transition-colors">
                <div className="font-mono text-[0.8125rem] font-bold text-text-muted group-hover:text-signal-verified transition-colors">05</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[1.0625rem] font-semibold text-text-inverse group-hover:text-signal-verified transition-colors">Domain Güvenliği</h3>
                  <p className="text-[0.875rem] text-text-inverse-muted leading-[1.55]">Şüpheli alan adlarını analiz et, risk sinyallerini gör.</p>
                </div>
                <div className="text-[1.125rem] text-text-muted group-hover:text-signal-verified transition-colors">→</div>
              </Link>

            </div>
          </div>
        </Container>
      </section>
    </Main>
  )
}
