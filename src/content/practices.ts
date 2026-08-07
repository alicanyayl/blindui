import type { Practice } from './types'

export const PRACTICES: Practice[] = [
  // User Practice
  {
    id: 'navigate-headings',
    title: 'Başlıklar Arasında Gezinme',
    category: 'Gezinme (Kullanıcı Pratiği)',
    description: 'Bir sayfada sadece başlıkları (H tuşu) kullanarak nasıl hızlıca bilgi bulunabileceğini tecrübe edin.',
    instructions: 'Aşağıdaki içerik alanında odaklanın. "Erişilebilirlik Nedir?" h2 başlığından başlayıp, sadece klavye ile ilerleyerek "Başardınız" butonunu bulun.',
    initialCode: `<div tabIndex="0" onFocus="console.log('focused')">
  <h2>Erişilebilirlik Nedir?</h2>
  <p>Erişilebilirlik herkesin web'i kullanabilmesidir.</p>
  
  <h2>WAI-ARIA</h2>
  <p>Semantik HTML eksik kaldığında kullanılır.</p>
  
  <h3>Roller (Roles)</h3>
  <p>Elementin ne olduğunu tanımlar.</p>
  
  <h2>Sonuç</h2>
  <p>Artık hazırsınız.</p>
  <button aria-label="Başardınız" onClick={() => alert('Başardınız!')}>Deneyimi Tamamla</button>
</div>`,
    targetCode: 'No target required for user practice',
    successMessage: 'Harika! Sadece başlıkları okuyarak uzun bir içeriği hızla tarayabildiniz.',
  },
  // Developer Practice
  {
    id: 'form-labels',
    title: 'Form Etiketleri (Geliştirici Pratiği)',
    category: 'Formlar',
    description: 'Etiketsiz (label) form elemanlarının ekran okuyucu kullanıcıları için nasıl bir engel oluşturduğunu görün ve kodu düzelterek engeli kaldırın.',
    instructions: 'Aşağıdaki kodda bir form alanı bulunuyor, ancak <input> elemanının erişilebilir bir etiketi yok. <label> etiketini kullanarak (htmlFor) input ile ilişkilendirin.',
    initialCode: `<form>
  <span>Adınız:</span>
  <input type="text" id="firstName" />
</form>`,
    targetCode: `<form>
  <label htmlFor="firstName">Adınız:</label>
  <input type="text" id="firstName" />
</form>`,
    successMessage: 'Tebrikler! <label> etiketi input ile doğru şekilde ilişkilendirildi.',
  },
  {
    id: 'alt-text',
    title: 'Alternatif Metin (Geliştirici Pratiği)',
    category: 'Görseller',
    description: 'Anlamsız görsel isimlerinin ekran okuyucuda yarattığı gürültüyü düzeltin.',
    instructions: 'Aşağıdaki <img> etiketinde alt niteliği (attribute) eksik. Görselin anlamını ifade eden bir alt metni ekleyin.',
    initialCode: `<img src="/images/hero-blindui.png" />`,
    targetCode: `<img src="/images/hero-blindui.png" alt="BlindUI platformunun karanlık temalı logosu" />`,
    successMessage: 'Harika! Görsel artık ekran okuyucu kullanıcıları için anlamlı bir şekilde betimleniyor.',
  }
]

export function getAllPractices() {
  return PRACTICES
}

export function getPracticeById(id: string) {
  return PRACTICES.find(p => p.id === id)
}
