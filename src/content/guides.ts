import type { Guide } from './types'

export const GUIDES: Guide[] = [
  {
    id: 'what-is-a-screen-reader',
    title: 'Ekran Okuyucu Nedir?',
    slug: 'ekran-okuyucu-nedir',
    category: 'Temeller',
    level: 'Başlangıç',
    summary: 'Ekran okuyucuların ne olduğunu ve görme engelli kullanıcıların dijital dünyayla nasıl etkileşim kurduğunu anlayın.',
    content: 'Ekran okuyucular (Screen Readers), işletim sistemi veya tarayıcı üzerindeki metinleri ve yapıları sese (veya Braille alfabesine) dönüştüren yazılımlardır. Görsel arayüzün altındaki Erişilebilirlik Ağacı (Accessibility Tree) üzerinden verileri okurlar.',
    publishedAt: '2026-08-01T00:00:00Z',
    lastReviewedAt: '2026-08-01T00:00:00Z',
    tags: ['temel', 'ekran-okuyucu'],
  },
  {
    id: 'choosing-screen-reader',
    title: 'Platforma Göre Ekran Okuyucu Seçimi',
    slug: 'platforma-gore-ekran-okuyucu-secimi',
    category: 'Temeller',
    level: 'Başlangıç',
    summary: 'Hangi işletim sisteminde hangi ekran okuyucunun standart veya yaygın olarak kullanıldığını öğrenin.',
    content: 'Windows için açık kaynaklı NVDA veya ticari JAWS en yaygın seçeneklerdir. macOS ve iOS cihazlarda VoiceOver sisteme entegre olarak gelir. Android cihazlarda ise TalkBack (Android Accessibility Suite) standarttır. Testlerinizi her zaman yerel ekran okuyucularla yapmalısınız.',
    publishedAt: '2026-08-02T00:00:00Z',
    lastReviewedAt: '2026-08-02T00:00:00Z',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    tags: ['nvda', 'voiceover', 'talkback', 'jaws'],
  },
  {
    id: 'basic-navigation',
    title: 'Temel Gezinme Kavramları',
    slug: 'temel-gezinme-kavramlari',
    category: 'Temeller',
    level: 'Başlangıç',
    summary: 'Ekran okuyucu kullanıcılarının sayfada nasıl hareket ettiğini (TAB, ok tuşları, rotor) kavrayın.',
    content: 'Kullanıcılar genellikle fare kullanmazlar. Klavye ile etkileşimli öğeler (bağlantılar, butonlar) arasında TAB tuşuyla gezinilirken, düz metinleri okumak için ok tuşları veya özel ekran okuyucu kısayolları kullanılır. Etkileşimli olmayan elemanlara odaklanılamaz.',
    publishedAt: '2026-08-03T00:00:00Z',
    lastReviewedAt: '2026-08-03T00:00:00Z',
    tags: ['klavye', 'gezinme'],
  },
  {
    id: 'headings-and-landmarks',
    title: 'Başlıklar ve Landmarklar',
    slug: 'basliklar-ve-landmarklar',
    category: 'Semantik HTML',
    level: 'Başlangıç',
    summary: 'Sayfanın iskeletini oluşturan başlık hiyerarşisi (H1-H6) ve ARIA landmarkların önemi.',
    content: 'Görme engelli bir kullanıcı, uzun bir sayfayı baştan sona okumak yerine "Başlıklar" menüsünü (Rotor veya Elements List) açarak sayfanın iskeletini inceler. H1, H2, H3 atlanmadan sıralı olmalıdır. <main>, <nav>, <header> gibi elementler sayfa içi atlamaları (skip links) kolaylaştırır.',
    publishedAt: '2026-08-04T00:00:00Z',
    lastReviewedAt: '2026-08-04T00:00:00Z',
    tags: ['baslik', 'h1', 'landmark'],
  },
  {
    id: 'links-and-buttons',
    title: 'Bağlantılar ve Butonlar',
    slug: 'baglantilar-ve-butonlar',
    category: 'Semantik HTML',
    level: 'Başlangıç',
    summary: '<a> ve <button> arasındaki teknik ve işlevsel farkları öğrenin.',
    content: 'Bağlantılar (a href) kullanıcıyı başka bir URL\'ye yönlendirirken (Enter tuşu çalışır), Butonlar (button) sayfa içinde bir eylem tetikler (Enter VE Boşluk tuşu çalışır). "Buraya tıklayın" gibi belirsiz bağlantı isimleri, Bağlantılar menüsünde bağlamsız kaldığı için kullanılamaz.',
    publishedAt: '2026-08-05T00:00:00Z',
    lastReviewedAt: '2026-08-05T00:00:00Z',
    tags: ['buton', 'link', 'div'],
  },
  {
    id: 'form-controls',
    title: 'Form Denetimleri',
    slug: 'form-denetimleri',
    category: 'Semantik HTML',
    level: 'Başlangıç',
    summary: 'Form elemanlarını (input, select) etiketlerle (label) ilişkilendirmenin hayati rolü.',
    content: 'Her bir form denetiminin (<input>, <textarea>) programlanabilir bir ismi (Accessible Name) olmalıdır. Bunu <label htmlFor="id"> ile sağlarsınız. Aksi halde ekran okuyucu "Düzenleme alanı, boş" diyecektir ve kullanıcı ne gireceğini bilemeyecektir.',
    publishedAt: '2026-08-06T00:00:00Z',
    lastReviewedAt: '2026-08-06T00:00:00Z',
    tags: ['form', 'label', 'input'],
  },
  {
    id: 'where-to-practice',
    title: 'Sırada Ne Var? Pratik Merkezi',
    slug: 'sirada-ne-var-pratik-merkezi',
    category: 'Temeller',
    level: 'Başlangıç',
    summary: 'Öğrendiklerinizi uygulamalı olarak test edin ve ekran okuyucu deneyimi kazanın.',
    content: 'Teori bitti! Artık uygulamanın /practice bölümüne giderek hatalı kodları düzeltebilir, /experience bölümüne giderek görsel arayüz olmadan nasıl gezineceğinizi deneyimleyebilirsiniz.',
    publishedAt: '2026-08-07T00:00:00Z',
    lastReviewedAt: '2026-08-07T00:00:00Z',
    tags: ['pratik', 'deneyim'],
  }
]

import type { GuideCategoryMeta } from './types'

export const GUIDE_CATEGORIES: GuideCategoryMeta[] = [
  { id: 'Temeller', label: 'Temeller', description: 'Ekran okuyucu dünyasına giriş.' },
  { id: 'Semantik HTML', label: 'Semantik HTML', description: 'Doğru etiketlerle güçlü sinyaller.' },
  { id: 'WAI-ARIA', label: 'WAI-ARIA', description: 'Gelişmiş erişilebilirlik desenleri.' },
  { id: 'Bileşenler', label: 'Bileşenler', description: 'Erişilebilir modern arayüz öğeleri.' }
]

export function getAllCategories() {
  return GUIDE_CATEGORIES
}

export function getGuidesByCategory(category: string) {
  return GUIDES.filter(g => g.category === category)
}

export function getGuideBySlug(slug: string) {
  return GUIDES.find(g => g.slug === slug)
}
