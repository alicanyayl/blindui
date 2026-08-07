import { useState, useMemo } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Main, Container, Section } from '@/components/ui/layout'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { getShortcuts, getAllScreenReaders, getAllPlatforms } from '@/content/shortcuts'
import { Search, MonitorSmartphone, Ear } from 'lucide-react'

export const Route = createFileRoute('/tools/')({
  component: ToolsIndex,
  staticData: {
    title: 'Araçlar ve Kısayollar — BlindUI'
  }
})

function ToolsIndex() {
  const [query, setQuery] = useState('')
  const [selectedSR, setSelectedSR] = useState<string>('')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('')

  const screenReaders = getAllScreenReaders()
  const platforms = getAllPlatforms()

  const filteredShortcuts = useMemo(() => {
    return getShortcuts(selectedSR || undefined, selectedPlatform || undefined, query)
  }, [query, selectedSR, selectedPlatform])

  // Group by category
  const groupedShortcuts = useMemo(() => {
    return filteredShortcuts.reduce((acc, shortcut) => {
      const catList = acc[shortcut.category] || []
      catList.push(shortcut)
      acc[shortcut.category] = catList
      return acc
    }, {} as Record<string, typeof filteredShortcuts>)
  }, [filteredShortcuts])

  return (
    <Main id="main-content">
      <Section className="pb-16 pt-24 border-b border-border bg-bg-primary">
        <Container>
          <div className="max-w-3xl">
            <Heading level="h1" className="text-text-primary mb-6">
              Araçlar ve Kısayollar
            </Heading>
            <Text variant="large" className="text-text-secondary leading-relaxed">
              Ekran okuyucuların karmaşık dünyasında yolunuzu bulun. Geliştiriciler ve test uzmanları için günlük hayatta en çok ihtiyaç duyulan ekran okuyucu komutları.
            </Text>
          </div>
        </Container>
      </Section>

      <Section className="py-12 border-b border-border bg-bg-surface sticky top-0 z-10 shadow-sm">
        <Container>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Search */}
            <div className="flex-1 relative">
              <label htmlFor="search-shortcuts" className="sr-only">Kısayol veya eylem ara</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-muted" aria-hidden="true" />
              </div>
              <input
                id="search-shortcuts"
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-border rounded-sm bg-bg-primary text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-focus-ring focus:border-transparent transition-colors"
                placeholder="Örn: başlık, NVDA, rotor..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-2">
                <Ear className="h-5 w-5 text-text-muted" aria-hidden="true" />
                <label htmlFor="filter-sr" className="sr-only">Ekran Okuyucu Filtresi</label>
                <select
                  id="filter-sr"
                  className="pl-3 pr-8 py-3 border border-border rounded-sm bg-bg-primary text-text-primary focus:outline-none focus:ring-2 focus:ring-focus-ring focus:border-transparent transition-colors appearance-none"
                  value={selectedSR}
                  onChange={(e) => setSelectedSR(e.target.value)}
                >
                  <option value="">Tüm Ekran Okuyucular</option>
                  {screenReaders.map(sr => <option key={sr} value={sr}>{sr}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <MonitorSmartphone className="h-5 w-5 text-text-muted" aria-hidden="true" />
                <label htmlFor="filter-platform" className="sr-only">Platform Filtresi</label>
                <select
                  id="filter-platform"
                  className="pl-3 pr-8 py-3 border border-border rounded-sm bg-bg-primary text-text-primary focus:outline-none focus:ring-2 focus:ring-focus-ring focus:border-transparent transition-colors appearance-none"
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                >
                  <option value="">Tüm Platformlar</option>
                  {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="py-16 bg-bg-primary min-h-[50vh]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div aria-live="polite" className="sr-only">
              {filteredShortcuts.length} sonuç bulundu.
            </div>

            {filteredShortcuts.length === 0 ? (
              <div className="text-center py-12">
                <Text variant="large" className="text-text-secondary">Aradığınız kriterlere uygun kısayol bulunamadı.</Text>
                <button 
                  onClick={() => { setQuery(''); setSelectedSR(''); setSelectedPlatform(''); }}
                  className="mt-4 text-accent-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
                >
                  Filtreleri Temizle
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                {Object.entries(groupedShortcuts).map(([category, shortcuts]) => (
                  <div key={category} className="space-y-6">
                    <Heading level="h2" className="text-2xl pb-4 border-b border-border">{category}</Heading>
                    <div className="grid grid-cols-1 gap-4">
                      {shortcuts.map(shortcut => (
                        <div 
                          key={shortcut.id} 
                          className="flex flex-col gap-6 p-6 border border-border rounded-sm bg-bg-surface hover:border-text-muted transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center rounded-sm bg-bg-primary px-2 py-1 text-xs font-medium text-text-secondary border border-border">
                              {shortcut.screenReader}
                            </span>
                            <span className="inline-flex items-center rounded-sm bg-bg-primary px-2 py-1 text-xs font-medium text-text-secondary border border-border">
                              {shortcut.platform}
                            </span>
                          </div>
                          
                          <div>
                            <Heading level="h3" className="text-text-primary text-lg">
                              {shortcut.description}
                            </Heading>
                            <div className="flex flex-wrap items-center gap-3 mt-2">
                              {shortcut.keys.map((key, kIndex) => (
                                <span key={kIndex} className="flex items-center gap-2">
                                  {kIndex > 0 && <span className="text-text-muted">+</span>}
                                  <kbd className="px-2 py-1.5 bg-bg-primary border border-border rounded-sm text-sm font-mono text-text-primary shadow-[0_2px_0_var(--color-border)]">
                                    {key}
                                  </kbd>
                                </span>
                              ))}
                              <span className="sr-only">
                                Kısayol tuşları: {shortcut.keys.join(' ve ')}
                              </span>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mt-2 text-text-secondary bg-bg-primary p-4 rounded-sm border border-border">
                            <div>
                              <strong className="block text-text-primary text-xs uppercase mb-1">Girdi Türü</strong>
                              {shortcut.inputType}
                            </div>
                            {shortcut.contextRequirements && (
                              <div className="md:col-span-2">
                                <strong className="block text-text-primary text-xs uppercase mb-1">Bağlam / Gereksinim</strong>
                                {shortcut.contextRequirements}
                              </div>
                            )}
                            <div>
                              <strong className="block text-text-primary text-xs uppercase mb-1">Kaynak</strong>
                              {shortcut.source} ({shortcut.sourceVersion})
                            </div>
                            <div>
                              <strong className="block text-text-primary text-xs uppercase mb-1">Doğrulama</strong>
                              <span className={
                                shortcut.verificationStatus === 'Verified' ? 'text-green-500' :
                                shortcut.verificationStatus === 'Sample' ? 'text-yellow-500' : 'text-red-400'
                              }>
                                {shortcut.verificationStatus}
                              </span>
                            </div>
                          </div>

                          {shortcut.notes && (
                            <p className="text-sm text-text-secondary border-t border-border/50 pt-4 mt-2">
                              {shortcut.notes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>
    </Main>
  )
}
