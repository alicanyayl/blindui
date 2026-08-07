import { createFileRoute, notFound } from '@tanstack/react-router'
import { Main, Container } from '@/components/ui/layout'
import { Link } from '@/components/ui/link'
import { getLabById } from '@/content/labs'
import { ChevronLeft, XCircle, CheckCircle2 } from 'lucide-react'

export const Route = createFileRoute('/accessibility/lab/$labId')({
  component: LabDetail,
  loader: ({ params }) => {
    const lab = getLabById(params.labId)
    if (!lab) throw notFound()
    return { lab }
  }
})

function LabDetail() {
  const { lab } = Route.useLoaderData()

  const renderComparison = () => {
    switch (lab.id) {
      case 'button-vs-div':
        return <ButtonVsDivLab />
      case 'meaningful-links':
        return <MeaningfulLinksLab />
      case 'heading-hierarchy':
        return <HeadingHierarchyLab />
      default:
        return <div className="text-text-muted p-8 border border-[#333]">Örnek henüz eklenmedi.</div>
    }
  }

  return (
    <Main id="main-content" className="bg-[#0A0A0A] text-bg-light min-h-screen font-mono">
      <section className="py-12 border-b-[1.5px] border-[#333] bg-[#0A0A0A]">
        <Container>
          <div className="max-w-[1200px] mx-auto">
            <Link 
              to="/accessibility/lab" 
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-text-muted hover:text-signal-verified mb-8 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> LABORATUVARA DÖN
            </Link>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.1] text-bg-light mb-6 tracking-tight">
                  {lab.title}
                </h1>
                <p className="text-[1.125rem] leading-[1.7] text-text-muted">
                  {lab.summary}
                </p>
              </div>
              
              <div className="p-6 border border-signal-amber bg-signal-amber/5">
                <h2 className="text-[0.75rem] uppercase tracking-[0.2em] text-signal-amber mb-3 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-signal-amber inline-block"></span>
                  Kullanıcı Etkisi
                </h2>
                <p className="text-[0.9375rem] text-[#ccc] leading-[1.6]">{lab.impact}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="max-w-[1200px] mx-auto">
            {renderComparison()}
          </div>
        </Container>
      </section>
    </Main>
  )
}

// -------------------------------------------------------------
// Lab Components
// -------------------------------------------------------------

function ButtonVsDivLab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Inaccessible */}
      <div className="border border-signal-danger bg-signal-danger/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-danger text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <XCircle className="h-3 w-3" aria-hidden="true" /> Erişilemez Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-danger">Clickable Div</h3>
          
          <div className="p-12 border border-signal-danger/30 bg-[#0A0A0A] flex justify-center items-center">
            <div 
              data-axe-ignore="true"
              className="inline-flex px-6 py-3 bg-[#333] text-bg-light cursor-pointer select-none border border-[#444] hover:bg-[#444] transition-colors"
              onClick={() => alert('Div tıklandı!')}
            >
              Gönder (Div)
            </div>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-danger text-[0.875rem] font-mono text-[#aaa]">
          <div className="text-signal-danger">{'<div onClick={...}>'}</div>
          <div>{'  Gönder (Div)'}</div>
          <div className="text-signal-danger">{'</div>'}</div>
        </div>
      </div>

      {/* Accessible */}
      <div className="border border-signal-verified bg-signal-verified/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-verified text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Erişilebilir Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-verified">HTML Button</h3>
          
          <div className="p-12 border border-signal-verified/30 bg-[#0A0A0A] flex justify-center items-center">
            <button 
              className="inline-flex px-6 py-3 bg-text-inverse text-bg-light cursor-pointer select-none border-[1.5px] border-border-light hover:border-signal-verified hover:text-signal-verified transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-verified"
              onClick={() => alert('Button tıklandı!')}
            >
              Gönder (Button)
            </button>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-verified text-[0.875rem] font-mono text-[#aaa]">
          <div className="text-signal-verified">{'<button onClick={...}>'}</div>
          <div>{'  Gönder (Button)'}</div>
          <div className="text-signal-verified">{'</button>'}</div>
        </div>
      </div>
    </div>
  )
}

function MeaningfulLinksLab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Inaccessible */}
      <div className="border border-signal-danger bg-signal-danger/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-danger text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <XCircle className="h-3 w-3" aria-hidden="true" /> Erişilemez Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-danger">Belirsiz Bağlantılar</h3>
          
          <div data-axe-ignore="true" className="space-y-6">
            <div className="p-6 bg-[#0A0A0A] border border-signal-danger/30">
              <h4 className="text-[1.125rem] text-bg-light mb-3">Erişilebilirlik Raporu 2026</h4>
              <p className="text-[0.875rem] text-text-muted mb-4">Yeni yayınlanan raporumuza göz atın.</p>
              <a href="#" className="text-signal-danger underline underline-offset-4">Buraya tıklayın</a>
            </div>
            <div className="p-6 bg-[#0A0A0A] border border-signal-danger/30">
              <h4 className="text-[1.125rem] text-bg-light mb-3">WCAG 3.0 Taslağı</h4>
              <p className="text-[0.875rem] text-text-muted mb-4">Gelecek standartlar hakkında bilgi edinin.</p>
              <a href="#" className="text-signal-danger underline underline-offset-4">Devamını oku</a>
            </div>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-danger text-[0.875rem]">
          <p className="text-signal-danger mb-2 font-bold uppercase tracking-widest text-[0.65rem]">Ekran Okuyucu Çıktısı:</p>
          <ul className="text-[#aaa] list-disc list-inside space-y-1">
            <li>"Link, Buraya tıklayın"</li>
            <li>"Link, Devamını oku"</li>
          </ul>
        </div>
      </div>

      {/* Accessible */}
      <div className="border border-signal-verified bg-signal-verified/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-verified text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Erişilebilir Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-verified">Bağlama Sahip Bağlantılar</h3>
          
          <div className="space-y-6">
            <div className="p-6 bg-[#0A0A0A] border border-signal-verified/30">
              <h4 className="text-[1.125rem] text-bg-light mb-3">Erişilebilirlik Raporu 2026</h4>
              <p className="text-[0.875rem] text-text-muted mb-4">Yeni yayınlanan raporumuza göz atın.</p>
              <Link href="#" className="text-signal-verified hover:underline underline-offset-4">Erişilebilirlik Raporu 2026'yı okuyun</Link>
            </div>
            <div className="p-6 bg-[#0A0A0A] border border-signal-verified/30">
              <h4 className="text-[1.125rem] text-bg-light mb-3">WCAG 3.0 Taslağı</h4>
              <p className="text-[0.875rem] text-text-muted mb-4">Gelecek standartlar hakkında bilgi edinin.</p>
              <Link href="#" className="text-signal-verified hover:underline underline-offset-4">
                Devamını oku <span className="sr-only">- WCAG 3.0 Taslağı</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-verified text-[0.875rem]">
          <p className="text-signal-verified mb-2 font-bold uppercase tracking-widest text-[0.65rem]">Ekran Okuyucu Çıktısı:</p>
          <ul className="text-[#aaa] list-disc list-inside space-y-1">
            <li>"Link, Erişilebilirlik Raporu 2026'yı okuyun"</li>
            <li>"Link, Devamını oku - WCAG 3.0 Taslağı"</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function HeadingHierarchyLab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Inaccessible */}
      <div className="border border-signal-danger bg-signal-danger/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-danger text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <XCircle className="h-3 w-3" aria-hidden="true" /> Erişilemez Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-danger">Atlanmış Başlıklar</h3>
          
          <div data-axe-ignore="true" className="bg-[#0A0A0A] p-8 border border-signal-danger/30 font-sans">
            <div className="text-2xl font-bold mb-4 text-white">Ürünümüz (h1)</div>
            <div className="text-lg mb-2 text-white">Neden Biz? (Görünüşe göre h4)</div>
            <p className="text-sm text-gray-400 mb-6">Çünkü en iyisiyiz.</p>
            
            <div className="text-xl font-bold mb-2 text-white">Özellikler (Görünüşe göre h2)</div>
            <p className="text-sm text-gray-400">Harika özellikler var.</p>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-danger text-[0.875rem] font-mono text-[#aaa]">
          <div>{'<h1>Ürünümüz</h1>'}</div>
          <div className="text-signal-danger">{'<h4>Neden Biz?</h4>'}</div>
          <div>{'<p>Çünkü en iyisiyiz.</p>'}</div>
          <div className="text-signal-danger">{'<h2>Özellikler</h2>'}</div>
        </div>
      </div>

      {/* Accessible */}
      <div className="border border-signal-verified bg-signal-verified/5 relative flex flex-col">
        <div className="absolute top-0 right-0 px-3 py-1 bg-signal-verified text-[#0A0A0A] text-[0.65rem] uppercase tracking-widest font-bold flex items-center gap-2">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Erişilebilir Desen
        </div>
        <div className="p-8 flex-1">
          <h3 className="text-[1.25rem] mb-8 text-signal-verified">Sıralı Başlıklar</h3>
          
          <div className="bg-[#0A0A0A] p-8 border border-signal-verified/30 font-sans">
            <div className="text-2xl font-bold mb-4 text-white">Ürünümüz (h2)</div>
            <div className="text-xl font-bold mb-2 text-white">Neden Biz? (h3)</div>
            <p className="text-sm text-gray-400 mb-6">Çünkü en iyisiyiz.</p>
            
            <div className="text-xl font-bold mb-2 text-white">Özellikler (h3)</div>
            <p className="text-sm text-gray-400">Harika özellikler var.</p>
          </div>
        </div>

        <div className="bg-[#050505] p-6 border-t border-signal-verified text-[0.875rem] font-mono text-[#aaa]">
          <div>{'<h2>Ürünümüz</h2>'}</div>
          <div className="text-signal-verified">{'  <h3>Neden Biz?</h3>'}</div>
          <div>{'  <p>Çünkü en iyisiyiz.</p>'}</div>
          <div className="text-signal-verified">{'  <h3>Özellikler</h3>'}</div>
        </div>
      </div>
    </div>
  )
}
