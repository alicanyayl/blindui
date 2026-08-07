import { createFileRoute, notFound } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { Link } from '@/components/ui/link'
import { getGuideBySlug, getAllCategories, GUIDES } from '@/content/guides'
import { ChevronLeft, Clock, MonitorSmartphone } from 'lucide-react'

export const Route = createFileRoute('/learn/$categoryId/$slug')({
  component: GuideDetail,
  loader: ({ params }) => {
    const guide = getGuideBySlug(params.slug)
    const category = getAllCategories().find(c => c.id === params.categoryId || c.id === decodeURIComponent(params.categoryId))
    if (!guide || !category || guide.category !== category.id) {
      throw notFound()
    }
    return { guide, category }
  }
})

function GuideDetail() {
  const { guide, category } = Route.useLoaderData()

  return (
    <Main id="main-content" className="bg-bg-light min-h-screen">
      {/* Article Header */}
      <section className="pt-24 pb-12 border-b border-border-light">
        <Container>
          <div className="max-w-[700px] mx-auto">
            <Link 
              to="/learn/$categoryId" 
              params={{ categoryId: category.id }}
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-inverse-muted hover:text-signal-verified mb-10 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> {category.label}
            </Link>
            
            <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.05] tracking-tight text-text-inverse mb-6">
              {guide.title}
            </h1>
            
            <p className="text-[1.125rem] text-text-inverse-muted leading-[1.7] mb-10">
              {guide.summary}
            </p>

            <div className="flex flex-wrap items-center gap-6 py-6 border-t border-border-light">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-text-inverse-muted">Seviye</span>
                <span className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-text-inverse">
                  <span className="w-2 h-2 bg-signal-verified rounded-full inline-block"></span>
                  {guide.level}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-text-inverse-muted">Yayın Tarihi</span>
                <span className="text-[0.875rem] font-medium text-text-inverse flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-text-inverse-muted" aria-hidden="true" />
                  {new Date(guide.publishedAt).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              {guide.platforms && (
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-text-inverse-muted">Platformlar</span>
                  <div className="flex items-center gap-1.5 text-[0.875rem] font-medium text-text-inverse">
                    <MonitorSmartphone className="h-4 w-4 text-text-inverse-muted" aria-hidden="true" />
                    {guide.platforms.join(', ')}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Article Content */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-[700px] mx-auto">
            <div className="prose prose-lg prose-slate max-w-none text-text-inverse-muted
              prose-headings:font-display prose-headings:font-normal prose-headings:text-text-inverse
              prose-h2:text-[2rem] prose-h2:mt-16 prose-h2:mb-6
              prose-h3:text-[1.5rem] prose-h3:mt-10 prose-h3:mb-4
              prose-p:leading-[1.8] prose-p:mb-6
              prose-a:text-signal-verified prose-a:font-medium prose-a:underline-offset-4 hover:prose-a:text-signal-verified/80
              prose-li:leading-[1.8] marker:text-border-light"
            >
              {guide.content.split('\n\n').map((paragraph, i) => {
                if (paragraph.trim().startsWith('## ')) {
                  return <h2 key={i}>{paragraph.replace('## ', '')}</h2>
                }
                if (paragraph.trim().startsWith('### ')) {
                  return <h3 key={i}>{paragraph.replace('### ', '')}</h3>
                }
                if (paragraph.trim().startsWith('- ')) {
                  return (
                    <ul key={i}>
                      {paragraph.split('\n').filter(l => l.trim().startsWith('- ')).map((item, j) => (
                        <li key={j}>{item.replace('- ', '')}</li>
                      ))}
                    </ul>
                  )
                }
                if (paragraph.trim().match(/^\d+\. /)) {
                   return (
                    <ol key={i}>
                      {paragraph.split('\n').filter(l => l.trim().match(/^\d+\. /)).map((item, j) => (
                        <li key={j}>{item.replace(/^\d+\. /, '')}</li>
                      ))}
                    </ol>
                  )
                }
                return <p key={i}>{paragraph}</p>
              })}
            </div>

            {/* Sources */}
            {guide.sources && guide.sources.length > 0 && (
              <div className="mt-24 pt-12 border-t border-border-light">
                <h3 className="font-display text-[1.5rem] mb-6 text-text-inverse">Kaynaklar ve Referanslar</h3>
                <ul className="space-y-4">
                  {guide.sources.map((source, i) => (
                    <li key={i}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-[0.9375rem] font-medium text-signal-verified hover:underline underline-offset-4">
                        {source.title} {source.author ? `— ${source.author}` : ''}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related Content */}
            {guide.relatedGuideIds && guide.relatedGuideIds.length > 0 && (
              <div className="mt-16 pt-12 border-t border-border-light">
                <h3 className="font-display text-[1.5rem] mb-8 text-text-inverse">Sıradaki Rehberler</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {guide.relatedGuideIds.map(relatedId => {
                    const relatedGuide = GUIDES.find(g => g.id === relatedId);
                    if (!relatedGuide) return null;
                    return (
                      <Link 
                        key={relatedId}
                        to="/learn/$categoryId/$slug"
                        params={{ categoryId: relatedGuide.category, slug: relatedGuide.slug }}
                        className="group flex flex-col p-8 border-[1.5px] border-border-light hover:border-signal-verified transition-colors bg-bg-paper"
                      >
                        <h4 className="font-display text-[1.25rem] mb-3 text-text-inverse group-hover:text-signal-verified transition-colors leading-[1.2]">
                          {relatedGuide.title}
                        </h4>
                        <span className="text-[0.875rem] text-text-inverse-muted mt-auto font-medium">Okumaya Devam Et →</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </Main>
  )
}
