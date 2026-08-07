import { createFileRoute, Link } from '@tanstack/react-router'
import { Container, Main } from '@/components/ui/layout'

export const Route = createFileRoute('/about')({
  component: About,
  staticData: {
    title: 'Hakkında — BlindUI'
  }
})

function About() {
  return (
    <Main id="main-content" className="bg-bg-light text-text-inverse selection:bg-accent-primary selection:text-text-inverse min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 border-b-[1.5px] border-border-light relative overflow-hidden">
        <Container>
          <div className="max-w-[800px] relative z-10">
            <h1 className="text-[clamp(3rem,6vw,5rem)] font-serif font-light leading-[1.05] tracking-tight mb-8">
              Manifesto ve <br />
              <span className="italic text-text-muted">Metodoloji</span>
            </h1>
            <p className="text-[1.25rem] md:text-[1.5rem] leading-[1.6] text-text-inverse-muted max-w-[45ch] font-light">
              BlindUI, web erişilebilirliğini öğrenmek, deneyimlemek ve pratikte
              uygulamak için tasarlanmış çok amaçlı bir açık kaynak platformudur.
            </p>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-24 bg-bg-light">
        <Container>
          <div className="max-w-[65ch] mx-auto space-y-16">

            <div className="space-y-6">
              <h2 className="text-[2rem] font-serif font-medium leading-[1.2] text-text-inverse">BlindUI Nedir?</h2>
              <p className="text-[1.125rem] leading-[1.8] text-text-inverse-muted">
                BlindUI, geliştiricilerin, tasarımcıların ve ürün ekiplerinin web
                erişilebilirliğini kavramasına ve uygulamasına yardımcı olmak için
                oluşturulmuş bir platformdur. Dört ana alanda hizmet verir:
              </p>
              <ul className="space-y-4 text-[1.125rem] leading-[1.8] text-text-inverse-muted pl-6 border-l-2 border-border-light">
                <li>
                  <strong className="text-text-inverse font-medium">Öğren:</strong> Semantik HTML,
                  WAI-ARIA ve erişilebilir bileşen kalıpları hakkında teknik rehberler.
                </li>
                <li>
                  <strong className="text-text-inverse font-medium">Pratik Yap:</strong> Form
                  etiketleri, alternatif metin, klavye navigasyonu gibi konularda uygulamalı egzersizler.
                </li>
                <li>
                  <strong className="text-text-inverse font-medium">Erişilebilirlik Laboratuvarı:</strong>{' '}
                  İyi ve kötü uygulama örneklerini yan yana inceleyin.
                </li>
                <li>
                  <strong className="text-text-inverse font-medium">Site Check:</strong> Şüpheli
                  alan adlarını güvenlik sinyalleri açısından analiz edin (ön yüz prototipi).
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-[2rem] font-serif font-medium leading-[1.2] text-text-inverse">Kime Yönelik?</h2>
              <ul className="space-y-3 text-[1.125rem] leading-[1.8] text-text-inverse-muted list-disc pl-5">
                <li>Görme engelli ve az gören kullanıcılar</li>
                <li>Ekran okuyucu kullanmayı öğrenenler</li>
                <li>Geliştiriciler ve tasarımcılar</li>
                <li>Eğitmenler ve kurumlar</li>
                <li>Erişilebilir web kullanımına ilgi duyan herkes</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="text-[2rem] font-serif font-medium leading-[1.2] text-text-inverse">BlindUI Deneyimi Nedir?</h2>
              <p className="text-[1.125rem] leading-[1.8] text-text-inverse-muted">
                BlindUI Deneyimi, görsel tasarım katmanı (CSS) kaldırıldığında bir
                arayüzün erişilebilirlik ağacında nasıl davrandığını gösteren teknik
                bir prototiptir. Anlamsal HTML yapısının görsel bağımsız var olmaya
                devam ettiğini kanıtlamak amacıyla tasarlanmıştır.
              </p>
              <div className="p-8 bg-bg-light-muted rounded-sm space-y-4 text-[1rem] leading-[1.7] text-text-inverse-muted shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
                <p>
                  <strong className="text-text-inverse font-medium uppercase text-[0.85rem] tracking-wider block mb-1">Deneyim Şunları Kanıtlar:</strong>{' '}
                  Doğru semantik yapı, görsel katman olmaksızın da tarayıcı ve
                  yardımcı teknolojiler tarafından yorumlanabilir.
                </p>
                <div className="w-full h-px bg-border-light/50 my-4"></div>
                <p>
                  <strong className="text-text-inverse font-medium uppercase text-[0.85rem] tracking-wider block mb-1">Deneyim Şunları Temsil Etmez:</strong>{' '}
                  Görme engeli taklidi veya gerçek bir ekran okuyucu deneyimi. Gerçek ekran okuyucuların (NVDA, VoiceOver, JAWS, TalkBack)
                  yerini tutmaz ve tutmayı amaçlamaz.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-[2rem] font-serif font-medium leading-[1.2] text-text-inverse">Sinyal ve Gürültü</h2>
              <p className="text-[1.125rem] leading-[1.8] text-text-inverse-muted">
                BlindUI'nin temel tasarım ilkesi <em>"Sinyal ve Gürültü"</em>dür. İnternette
                yapı, anlam ve etkileşim birer{' '}
                <strong className="text-text-inverse font-medium">sinyaldir</strong>. Yanıltıcı,
                aşırı veya erişilemeyen sunum ise{' '}
                <strong className="text-text-inverse font-medium">gürültüdür</strong>. BlindUI,
                görsel tasarım ile erişilebilirliğin birbirine düşman olmadığını,
                aksine her ikisinin de aynı anlamlı yapıyı paylaşması gerektiğini savunur.
              </p>
            </div>

            <div className="pt-12 border-t-[1.5px] border-border-light flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <p className="text-text-muted text-[0.9375rem] max-w-[40ch]">
                BlindUI açık kaynaklıdır. Katkı sağlamak veya kaynak kodu incelemek için GitHub'ı ziyaret edin.
              </p>
              <Link
                to="/"
                className="group inline-flex items-center gap-3 font-mono text-[0.75rem] uppercase tracking-widest text-text-inverse hover:text-accent-primary transition-colors"
              >
                ANA SAYFAYA DÖN 
                <span className="w-8 h-px bg-text-inverse group-hover:bg-accent-primary transition-colors inline-block relative after:content-[''] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:border-t after:border-r after:border-current after:rotate-45"></span>
              </Link>
            </div>

          </div>
        </Container>
      </section>
    </Main>
  )
}
