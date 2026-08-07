import { createFileRoute, Link as RouterLink } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { getAllCategories, getGuidesByCategory } from '@/content/guides'

export const Route = createFileRoute('/learn/')({
  component: LearnIndex,
  staticData: {
    title: 'Öğren — BlindUI'
  }
})

function LearnIndex() {
  const categories = getAllCategories()
  // Filter out empty categories
  const activeCategories = categories.filter(c => getGuidesByCategory(c.id).length > 0)

  return (
    <Main id="main-content">
      {/* Hero Section */}
      <section className="bg-bg-surface border-b border-border py-14 md:py-24" aria-labelledby="learn-heading">
        <Container>
          <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted mb-3">
            Öğrenme Yolu
          </div>
          <h1 id="learn-heading" className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.05] text-text-primary mb-5">
            Erişilebilirliği Öğren
          </h1>
          <p className="max-w-[50ch] text-base leading-[1.75] text-text-secondary">
            İster ekran okuyucu kullanmayı öğrenin, ister erişilebilir web arayüzleri geliştirmeyi. Temel kavramlardan gelişmiş WAI-ARIA desenlerine, her konu bir öncekinin üzerine inşa edilmiştir.
          </p>
        </Container>
      </section>

      {/* Body Section */}
      <section className="bg-bg-light py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16">
            
            {/* Sidebar Table of Contents */}
            <aside className="hidden lg:flex flex-col gap-6" aria-label="Kategoriler">
              <div className="flex flex-col gap-0">
                <div className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-text-inverse-muted mb-2 flex items-center gap-2 after:content-[''] after:flex-1 after:h-[1px] after:bg-border-light">
                  Kategoriler
                </div>
                {activeCategories.map((category) => (
                  <RouterLink 
                    key={category.id}
                    to="/learn/$categoryId"
                    params={{ categoryId: category.id }}
                    className="flex items-center gap-3 py-2.5 text-[0.9375rem] text-text-inverse-muted hover:text-signal-verified transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full border-[1.5px] border-current shrink-0"></span>
                    {category.label}
                  </RouterLink>
                ))}
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col gap-16">
              {activeCategories.map((category) => {
                const guides = getGuidesByCategory(category.id)
                return (
                  <div key={category.id} className="flex flex-col">
                    <div className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-inverse-muted mb-6">
                      {category.label} · {guides.length} bölüm
                    </div>
                    <div className="flex flex-col gap-8" role="list">
                      {guides.map((guide, idx) => (
                        <RouterLink 
                          key={guide.id}
                          to="/learn/$categoryId/$slug"
                          params={{ categoryId: category.id, slug: guide.slug }}
                          className="group grid grid-cols-[2.5rem_1fr] gap-5 pb-8 border-b border-border-light last:border-b-0 hover:bg-transparent"
                          role="listitem"
                        >
                          <div className="font-display text-[2rem] font-light leading-none text-border-light mt-[-0.15rem] group-hover:text-signal-verified transition-colors">
                            {idx + 1}
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <h3 className="font-display text-[1.375rem] font-normal leading-[1.2] text-text-inverse group-hover:text-signal-verified transition-colors">
                              {guide.title}
                            </h3>
                            <div className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-text-inverse-muted">
                              <span className="w-2 h-2 bg-signal-verified rounded-full inline-block"></span>
                              {guide.level}
                            </div>
                            <p className="text-[0.875rem] text-text-inverse-muted leading-[1.6] mt-1 max-w-[52ch]">
                              {guide.summary}
                            </p>
                          </div>
                        </RouterLink>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

          </div>
        </Container>
      </section>
    </Main>
  )
}
