import { createFileRoute, Link as RouterLink } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { Link } from '@/components/ui/link'
import { getGuidesByCategory, getAllCategories } from '@/content/guides'
import { ChevronLeft } from 'lucide-react'

export const Route = createFileRoute('/learn/$categoryId/')({
  component: CategoryIndex,
  loader: ({ params }) => {
    const category = getAllCategories().find(c => c.id === params.categoryId || c.id === decodeURIComponent(params.categoryId))
    if (!category) throw new Error('Category not found')
    const guides = getGuidesByCategory(category.id)
    return { category, guides }
  }
})

function CategoryIndex() {
  const { category, guides } = Route.useLoaderData()

  return (
    <Main id="main-content">
      {/* Hero Section */}
      <section className="bg-bg-surface border-b border-border py-14 md:py-24" aria-labelledby="cat-heading">
        <Container>
          <div className="max-w-3xl">
            <Link to="/learn" className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted hover:text-text-primary mb-8 transition-colors">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Öğrenme Merkezine Dön
            </Link>
            <h1 id="cat-heading" className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.05] text-text-primary mb-5">
              {category.label}
            </h1>
            <p className="text-base leading-[1.75] text-text-secondary">
              {category.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Body Section */}
      <section className="bg-bg-light py-16 md:py-20">
        <Container>
          <div className="max-w-4xl">
            {guides.length === 0 ? (
              <div className="p-8 bg-bg-light border border-border-light text-center">
                <p className="text-text-inverse-muted">Bu kategoride henüz rehber bulunmuyor.</p>
              </div>
            ) : (
              <div className="flex flex-col">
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
            )}
          </div>
        </Container>
      </section>
    </Main>
  )
}
