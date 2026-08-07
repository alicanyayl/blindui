import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react'
import type { SiteCheckResult } from '@/content/types'

export const Route = createFileRoute('/site-check/')({
  component: SiteCheckIndex,
  staticData: {
    title: 'Site Check — BlindUI'
  }
})

function SiteCheckIndex() {
  const [query, setQuery] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [result, setResult] = useState<SiteCheckResult | null>(null)
  
  const handleScan = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsScanning(true)
    setResult(null)

    // Simulate scan delay
    setTimeout(() => {
      // Mock result logic based on domain
      const domain = query.toLowerCase().trim()
      
      if (domain.includes('bank') && domain.includes('0')) {
        // Lookalike threat
        setResult({
          domain,
          status: 'malicious',
          timestamp: new Date().toISOString(),
          signals: [
            { type: 'lookalike', title: 'Oltalama (Phishing) Şüphesi', description: 'Bu adres bilinen bir finans kurumunu taklit etmeye çalışıyor (Lookalike domain).' },
            { type: 'threat', title: 'Kara Liste Eşleşmesi', description: 'Bu domain son 24 saat içinde raporlanan şüpheli adresler listesinde.' }
          ]
        })
      } else if (domain.includes('.gov') || domain.includes('.edu') || domain === 'google.com') {
        // Safe
        setResult({
          domain,
          status: 'safe',
          timestamp: new Date().toISOString(),
          signals: [
            { type: 'trust', title: 'Geçerli Sertifika', description: 'SSL sertifikası doğrulanmış ve güvenilir bir kurum tarafından sağlanmış.' },
            { type: 'trust', title: 'Bilinen Domain', description: 'Bu adres uzun süredir aktif ve güvenilir kayıtlar içeriyor.' }
          ]
        })
      } else {
        // Suspicious/Neutral
        setResult({
          domain,
          status: 'suspicious',
          timestamp: new Date().toISOString(),
          signals: [
            { type: 'neutral', title: 'Yeni Kayıt', description: 'Bu domain son 30 gün içinde kaydedilmiş. Alışveriş yaparken dikkatli olun.' },
            { type: 'trust', title: 'Geçerli Sertifika', description: 'Bağlantı şifreli ancak site kimliği doğrulanmadı (Domain Validation).' }
          ]
        })
      }
      
      setIsScanning(false)
    }, 1500)
  }

  return (
    <Main id="main-content" className="bg-[#0A0A0A] text-bg-light min-h-screen font-mono">
      <section className="py-24 border-b-[1.5px] border-[#333] relative overflow-hidden">
        {/* Grid Background */}
        <div 
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '2rem 2rem'
          }}
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="max-w-[800px] mx-auto text-center space-y-6">
            <div className="text-[0.65rem] uppercase tracking-[0.2em] text-signal-amber mb-4 inline-block px-2 py-1 border border-signal-amber">
              SYS.SCANNER.MODULE
            </div>
            
            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.1] tracking-tighter mb-6 text-bg-light">
              [SITE_CHECK]
            </h1>
            <p className="text-[1.125rem] leading-[1.7] text-text-muted max-w-[50ch] mx-auto">
              Şüpheli bir bağlantı mı aldınız? URL'yi tarayıcıya girin ve hedefin güvenilirlik sinyallerini analiz edelim.
            </p>
            
            {/* Architectural Boundary Disclosure */}
            <div className="mt-8 p-6 bg-[#111] border border-[#333] text-left">
              <h2 className="text-[0.65rem] font-bold uppercase tracking-widest text-signal-amber mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-signal-amber rounded-full"></span> Uyarı
              </h2>
              <p className="text-[0.875rem] text-text-muted leading-[1.6]">
                Site Check bir <strong>güvenlik ve kimlik doğrulama</strong> aracıdır. Resmi alan adı eşleşmelerini ve olası oltalama (phishing) tehditlerini denetler. 
                Bir sitenin erişilebilir olup olmadığını kontrol etmez.
              </p>
            </div>

            <form onSubmit={handleScan} className="mt-12 flex flex-col md:flex-row max-w-2xl mx-auto gap-4">
              <div className="relative flex-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-signal-amber">
                  {'>'}
                </div>
                <input
                  type="text"
                  placeholder="URL veya domain girin..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-8 pr-4 py-4 bg-[#0A0A0A] border-[1.5px] border-[#333] text-bg-light placeholder:text-[#555] focus-visible:outline-none focus-visible:ring-0 focus-visible:border-signal-amber transition-colors font-mono"
                  aria-label="Kontrol edilecek domain veya URL"
                  spellCheck="false"
                />
              </div>
              <button 
                type="submit" 
                disabled={isScanning || !query.trim()}
                className="px-8 py-4 bg-signal-amber text-[#0A0A0A] font-bold uppercase tracking-wider text-[0.875rem] disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-amber focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                {isScanning ? 'Taranıyor...' : 'Analiz Et'}
              </button>
            </form>
          </div>
        </Container>
      </section>

      {/* Results Region */}
      <section className="py-24 bg-[#050505] min-h-[40vh]" aria-live="polite">
        <Container>
          {isScanning && (
            <div className="max-w-[800px] mx-auto p-8 border-[1.5px] border-[#333] flex items-center gap-4 text-signal-amber">
              <div className="w-3 h-3 rounded-full bg-signal-amber animate-ping"></div>
              <span className="uppercase tracking-widest text-[0.75rem]">Hedef taranıyor, lütfen bekleyin...</span>
            </div>
          )}

          {result && !isScanning && (
            <div className="max-w-[800px] mx-auto animate-in slide-in-from-bottom-4 fade-in duration-500">
              <div className={`p-8 border-[1.5px] ${
                result.status === 'safe' ? 'border-signal-verified bg-signal-verified/5' : 
                result.status === 'malicious' ? 'border-signal-danger bg-signal-danger/5' : 
                'border-signal-amber bg-signal-amber/5'
              }`}>
                <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8 pb-8 border-b border-[#333]">
                  <div className={`p-4 ${
                    result.status === 'safe' ? 'text-signal-verified bg-signal-verified/10' : 
                    result.status === 'malicious' ? 'text-signal-danger bg-signal-danger/10' : 
                    'text-signal-amber bg-signal-amber/10'
                  }`}>
                    {result.status === 'safe' ? <ShieldCheck className="h-10 w-10" /> : 
                     result.status === 'malicious' ? <ShieldAlert className="h-10 w-10" /> : 
                     <ShieldQuestion className="h-10 w-10" />}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h2 className="text-[2rem] font-bold tracking-tight truncate">{result.domain}</h2>
                    <div className="flex items-center gap-4 mt-2">
                      <span className={`text-[0.75rem] uppercase tracking-widest font-bold ${
                        result.status === 'safe' ? 'text-signal-verified' : 
                        result.status === 'malicious' ? 'text-signal-danger' : 
                        'text-signal-amber'
                      }`}>
                        {result.status === 'safe' ? '[GÜVENLİ HEDEF]' : 
                         result.status === 'malicious' ? '[TEHDİT TESPİT EDİLDİ]' : 
                         '[ŞÜPHELİ / YETERSİZ SİNYAL]'}
                      </span>
                      <span className="text-[#666] text-[0.75rem]">{new Date(result.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-[0.65rem] uppercase tracking-[0.2em] text-[#666] border-b border-[#333] pb-2">Analiz Logları</h3>
                  <ul className="space-y-4">
                    {result.signals.map((signal, idx) => (
                      <li key={idx} className="flex items-start gap-4 p-4 bg-[#0A0A0A] border border-[#333]">
                        <div className="mt-1 font-mono text-[#666] text-[0.65rem] shrink-0">
                          [{String(idx + 1).padStart(2, '0')}]
                        </div>
                        <div className="flex-1">
                          <strong className={`block text-[0.9375rem] mb-2 ${
                            signal.type === 'trust' ? 'text-signal-verified' : 
                            signal.type === 'threat' || signal.type === 'lookalike' ? 'text-signal-danger' : 
                            'text-signal-amber'
                          }`}>
                            {signal.title}
                          </strong>
                          <span className="text-[0.875rem] text-text-muted leading-[1.6]">{signal.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </Main>
  )
}
