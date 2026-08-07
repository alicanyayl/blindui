import { createFileRoute, Link as RouterLink } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { getAllPractices } from '@/content/practices'
import { ArrowRight, Code, Eye } from 'lucide-react'

export const Route = createFileRoute('/practice/')({
  component: PracticeIndex,
  staticData: {
    title: 'Pratik Yap — BlindUI'
  }
})

function PracticeIndex() {
  const practices = getAllPractices()
  
  const userPractices = practices.filter(p => p.category.includes('Kullanıcı Pratiği'))
  const devPractices = practices.filter(p => !p.category.includes('Kullanıcı Pratiği'))

  return (
    <Main id="main-content">
      {/* Hero Section */}
      <section className="bg-bg-surface border-b border-border py-14 md:py-24" aria-labelledby="practice-heading">
        <Container>
          <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-3">
            Uygulama Merkezi
          </div>
          <h1 id="practice-heading" className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.05] text-text-primary mb-5">
            Erişilebilirliği Pratik Yapın
          </h1>
          <p className="max-w-[50ch] text-base leading-[1.75] text-text-secondary">
            Öğrendiklerinizi uygulayın. Kullanıcı pratiklerinde arayüzün nasıl duyulduğunu tecrübe edin, geliştirici pratiklerinde ise hatalı kodları düzeltin.
          </p>
        </Container>
      </section>

      {/* Body Section */}
      <section className="bg-bg-light py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* User Practices Column */}
            <div className="flex flex-col">
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-inverse-muted mb-8 pb-4 border-b border-border-light flex items-center justify-between">
                <span>Kullanıcı Pratiği</span>
                <span className="bg-signal-amber text-bg-primary px-2 py-0.5 rounded-sm font-semibold">{userPractices.length} Görev</span>
              </div>
              
              <div className="flex flex-col gap-6" role="list">
                {userPractices.map((practice) => (
                  <RouterLink
                    key={practice.id}
                    to="/practice/$practiceId"
                    params={{ practiceId: practice.id }}
                    className="group flex flex-col p-8 bg-bg-paper border border-border-light hover:border-signal-amber transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    role="listitem"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-signal-amber/10 text-signal-amber rounded-full">
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-[1.25rem] font-normal text-text-inverse group-hover:text-signal-amber transition-colors">
                        {practice.title}
                      </h3>
                    </div>
                    <p className="text-[0.875rem] text-text-inverse-muted leading-[1.6] mb-6">
                      {practice.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-border-light/50 flex justify-between items-center text-[0.8125rem] font-medium text-text-inverse group-hover:text-signal-amber transition-colors">
                      Deneyimi Başlat <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </RouterLink>
                ))}
              </div>
            </div>

            {/* Developer Practices Column */}
            <div className="flex flex-col">
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-inverse-muted mb-8 pb-4 border-b border-border-light flex items-center justify-between">
                <span>Geliştirici Pratiği</span>
                <span className="bg-signal-verified text-bg-light px-2 py-0.5 rounded-sm font-semibold">{devPractices.length} Görev</span>
              </div>
              
              <div className="flex flex-col gap-6" role="list">
                {devPractices.map((practice) => (
                  <RouterLink
                    key={practice.id}
                    to="/practice/$practiceId"
                    params={{ practiceId: practice.id }}
                    className="group flex flex-col p-8 bg-text-inverse text-bg-light border border-text-inverse hover:border-signal-verified transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    role="listitem"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-signal-verified/20 text-signal-verified rounded-full">
                        <Code className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-[1.25rem] font-normal text-bg-light group-hover:text-signal-verified transition-colors">
                        {practice.title}
                      </h3>
                    </div>
                    <p className="text-[0.875rem] text-text-muted leading-[1.6] mb-6">
                      {practice.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-text-inverse-muted/30 flex justify-between items-center text-[0.8125rem] font-mono text-bg-light group-hover:text-signal-verified transition-colors uppercase tracking-wider">
                      Kodu Düzelt <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </RouterLink>
                ))}
              </div>
            </div>

          </div>
        </Container>
      </section>
    </Main>
  )
}
