import type { Lab } from './types'

export const LABS: Lab[] = [
  {
    id: 'button-vs-div',
    title: 'Button vs Clickable Div',
    summary: 'Neden onClick olayını bir div veya span yerine button etiketine eklemelisiniz?',
    impact: 'Eğer bir <div> kullanırsanız, ekran okuyucu kullanıcısı bunun tıklanabilir olduğunu (role="button" vermediğiniz sürece) bilemez. Ayrıca klavyeden (Space veya Enter) tetiklenmez.'
  },
  {
    id: 'meaningful-links',
    title: 'Anlamlı vs Belirsiz Bağlantılar',
    summary: '"Buraya tıklayın" veya "Devamını oku" bağlantılarının yarattığı kafa karışıklığı.',
    impact: 'Ekran okuyucu kullanıcıları genellikle sayfadaki sadece bağlantıları (Links List) okutarak gezinirler. Sadece "Devamını oku" yazan 10 tane bağlantı duyduklarında, nereye gideceklerini bilemezler.'
  },
  {
    id: 'heading-hierarchy',
    title: 'Doğru vs Yanlış Başlık Hiyerarşisi',
    summary: 'Sadece görsel boyut için h1, h2, h3 etiketlerini kullanmanın sakıncaları.',
    impact: 'Başlıklar (Headings) ekran okuyucu kullanıcıları için sayfanın içindekiler tablosudur (TOC). h1\'den direkt h4\'e atlamak, aradaki içeriğin kaybolduğu veya mantıksız olduğu izlenimini verir.'
  }
]

export function getAllLabs() {
  return LABS
}

export function getLabById(id: string) {
  return LABS.find(l => l.id === id)
}
