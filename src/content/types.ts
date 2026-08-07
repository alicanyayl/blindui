import { z } from 'zod'

export const ContentLevelSchema = z.enum(['Başlangıç', 'Orta', 'İleri'])
export type ContentLevel = z.infer<typeof ContentLevelSchema>

export const PlatformSchema = z.enum(['Web', 'iOS', 'Android', 'Windows', 'macOS'])
export type Platform = z.infer<typeof PlatformSchema>

export const ScreenReaderSchema = z.enum(['NVDA', 'JAWS', 'VoiceOver', 'TalkBack'])
export type ScreenReader = z.infer<typeof ScreenReaderSchema>

export const GuideCategorySchema = z.enum(['Temeller', 'Semantik HTML', 'WAI-ARIA', 'Bileşenler'])
export type GuideCategory = z.infer<typeof GuideCategorySchema>

export const GuideCategoryMetaSchema = z.object({
  id: GuideCategorySchema,
  label: z.string(),
  description: z.string(),
})
export type GuideCategoryMeta = z.infer<typeof GuideCategoryMetaSchema>

export const ContentSourceSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  author: z.string().optional(),
})
export type ContentSource = z.infer<typeof ContentSourceSchema>

export const GuideSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  category: GuideCategorySchema,
  level: ContentLevelSchema,
  summary: z.string(),
  content: z.string(), // We'll store markdown or HTML string here for now
  publishedAt: z.string().datetime(),
  lastReviewedAt: z.string().datetime(),
  platforms: z.array(PlatformSchema).optional(),
  screenReaders: z.array(ScreenReaderSchema).optional(),
  tags: z.array(z.string()),
  sources: z.array(ContentSourceSchema).optional(),
  relatedGuideIds: z.array(z.string()).optional(),
})
export type Guide = z.infer<typeof GuideSchema>

export const ShortcutCategorySchema = z.enum([
  'Temel Gezinme', 
  'Okuma', 
  'Tablolar', 
  'Formlar', 
  'Landmarklar'
])
export type ShortcutCategory = z.infer<typeof ShortcutCategorySchema>

export const ShortcutSchema = z.object({
  id: z.string(),
  screenReader: z.enum(['NVDA', 'JAWS', 'VoiceOver', 'TalkBack']),
  platform: z.enum(['Windows', 'macOS', 'iOS', 'Android', 'All']),
  inputType: z.enum(['Keyboard', 'Touch Gesture']),
  category: z.string(),
  command: z.string(),
  description: z.string(),
  keys: z.array(z.string()),
  contextRequirements: z.string().optional(),
  source: z.string(),
  sourceVersion: z.string(),
  verificationStatus: z.enum(['Verified', 'Unverified', 'Sample']),
  notes: z.string().optional(),
})
export type Shortcut = z.infer<typeof ShortcutSchema>

export const PracticeCategorySchema = z.enum([
  'Formlar', 
  'Görseller', 
  'Klavye', 
  'Semantik',
  'Gezinme (Kullanıcı Pratiği)'
])
export type PracticeCategory = z.infer<typeof PracticeCategorySchema>

export const PracticeSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: PracticeCategorySchema,
  description: z.string(),
  instructions: z.string(),
  initialCode: z.string(),
  targetCode: z.string(),
  successMessage: z.string(),
})
export type Practice = z.infer<typeof PracticeSchema>

export const LabSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  impact: z.string(),
})
export type Lab = z.infer<typeof LabSchema>

export const SiteCheckSignalSchema = z.object({
  type: z.enum(['trust', 'threat', 'neutral', 'lookalike']),
  title: z.string(),
  description: z.string(),
})
export type SiteCheckSignal = z.infer<typeof SiteCheckSignalSchema>

export const SiteCheckResultSchema = z.object({
  domain: z.string(),
  status: z.enum(['safe', 'suspicious', 'malicious']),
  signals: z.array(SiteCheckSignalSchema),
  timestamp: z.string(),
})
export type SiteCheckResult = z.infer<typeof SiteCheckResultSchema>
