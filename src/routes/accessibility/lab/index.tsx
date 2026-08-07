import { createFileRoute, Link as RouterLink } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { getAllLabs } from '@/content/labs'
import { ArrowRight, Beaker, ChevronLeft } from 'lucide-react'

export const Route = createFileRoute('/accessibility/lab/')({
  component: LabIndex,
  staticData: {
    title: 'Erişilebilirlik Laboratuvarı — BlindUI'
  }
})

function LabIndex() {
  const labs = getAllLabs()

  return (
    <Main id="main-content" className="bg-[#0A0A0A] text-bg-light min-h-screen font-mono">
      {/* Hero Section */}
      <section className="py-24 border-b-[1.5px] border-[#333]" aria-labelledby="lab-heading">
        <Container>
          <div className="max-w-[800px]">
            <RouterLink 
              to="/accessibility" 
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted hover:text-signal-verified mb-8 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> MODÜLE DÖN
            </RouterLink>
            
            <div className="text-[0.65rem] uppercase tracking-[0.2em] text-signal-danger mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal-danger inline-block animate-pulse"></span>
              LAB.ENVIRONMENT.ACTIVE
            </div>
            
            <h1 id="lab-heading" className="text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.1] text-bg-light mb-6 tracking-tight">
              [Sinyal Analizi: Laboratuvar]
            </h1>
            <p className="text-[1.125rem] leading-[1.7] text-text-muted max-w-[60ch]">
              Görsel gürültünün ardındaki gerçek veri yapısını inceleyin. Hatalı ve doğru desenleri yan yana analiz ederek ekran okuyucu etkilerini doğrudan gözlemleyin.
            </p>
          </div>
        </Container>
      </section>

      {/* Lab List */}
      <section className="py-24">
        <Container>
          <div className="max-w-[1200px]">
            <div className="text-[0.75rem] uppercase tracking-[0.2em] text-text-muted mb-12 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-text-muted"></span>
              Deney Protokolleri
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {labs.map((lab, idx) => (
                <RouterLink
                  key={lab.id}
                  to="/accessibility/lab/$labId"
                  params={{ labId: lab.id }}
                  className="group flex flex-col border-[1.5px] border-[#333] p-8 hover:border-signal-verified bg-[#0A0A0A] hover:bg-signal-verified/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-verified relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-100 transition-opacity">
                    <div className="text-[4rem] font-bold text-signal-verified leading-none">
                      0{idx + 1}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-8 relative z-10">
                    <div className="text-signal-amber border border-signal-amber/30 p-2 bg-signal-amber/10 group-hover:border-signal-verified group-hover:text-signal-verified group-hover:bg-signal-verified/10 transition-colors">
                      <Beaker className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="text-[0.65rem] text-[#666] group-hover:text-signal-verified transition-colors tracking-widest">
                      TEST.PROTOCOL_{String(idx + 1).padStart(3, '0')}
                    </div>
                  </div>
                  
                  <h3 className="text-[1.5rem] font-normal text-bg-light mb-4 group-hover:text-signal-verified transition-colors relative z-10 tracking-tight">
                    {lab.title}
                  </h3>
                  
                  <p className="text-[0.875rem] text-text-muted leading-[1.6] mb-8 relative z-10 flex-1">
                    {lab.summary}
                  </p>
                  
                  <div className="pt-4 border-t border-[#333] flex justify-between items-center text-[0.75rem] text-signal-verified uppercase tracking-widest font-bold relative z-10">
                    <span>Protokolü Başlat</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </RouterLink>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </Main>
  )
}
