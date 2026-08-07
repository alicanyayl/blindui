import type { Shortcut } from './types'

export const SHORTCUTS: Shortcut[] = [
  {
    id: 'nvda-win-elements',
    screenReader: 'NVDA',
    platform: 'Windows',
    inputType: 'Keyboard',
    category: 'Temel Gezinme',
    command: 'NVDA + F7',
    description: 'Elemanlar Listesi İletişim Kutusunu açar.',
    keys: ['NVDA', 'F7'],
    contextRequirements: 'Browse Mode (Göz Atma Modu) aktif olmalıdır.',
    source: 'NVDA 2023.3 User Guide',
    sourceVersion: '2023.3',
    verificationStatus: 'Unverified',
    notes: 'Bağlantılar, başlıklar ve landmarklar arasında hızlıca gezinmeyi sağlar.'
  },
  {
    id: 'vo-mac-rotor',
    screenReader: 'VoiceOver',
    platform: 'macOS',
    inputType: 'Keyboard',
    category: 'Temel Gezinme',
    command: 'VO + U',
    description: 'Rotor menüsünü açar.',
    keys: ['VO', 'U'],
    contextRequirements: 'Odak tarayıcıda veya desteklenen bir uygulamada olmalıdır.',
    source: 'Apple VoiceOver Guide',
    sourceVersion: 'macOS 14',
    verificationStatus: 'Sample',
    notes: 'VO tuş kombinasyonu genellikle Control + Option tuşlarıdır.'
  },
  {
    id: 'vo-mac-h',
    screenReader: 'VoiceOver',
    platform: 'macOS',
    inputType: 'Keyboard',
    category: 'Temel Gezinme',
    command: 'VO + Command + H',
    description: 'Sonraki başlığa gider.',
    keys: ['VO', 'Command', 'H'],
    source: 'Apple VoiceOver Guide',
    sourceVersion: 'macOS 14',
    verificationStatus: 'Sample',
  }
]

export function getShortcuts(screenReader?: string, platform?: string, query?: string) {
  return SHORTCUTS.filter(s => {
    const matchSR = screenReader ? s.screenReader === screenReader : true
    const matchPlatform = platform ? s.platform === platform : true
    const matchQuery = query 
      ? s.description.toLowerCase().includes(query.toLowerCase()) || 
        s.category.toLowerCase().includes(query.toLowerCase()) ||
        s.command.toLowerCase().includes(query.toLowerCase())
      : true
      
    return matchSR && matchPlatform && matchQuery
  })
}

export function getAllScreenReaders() {
  return Array.from(new Set(SHORTCUTS.map(s => s.screenReader)))
}

export function getAllPlatforms() {
  return Array.from(new Set(SHORTCUTS.map(s => s.platform)))
}
