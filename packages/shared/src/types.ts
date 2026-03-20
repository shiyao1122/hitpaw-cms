import type {
  BANNER_VARIANTS,
  BLOCK_COMPONENTS,
  INLINE_BANNER_LAYOUTS,
  LINK_TARGETS,
  PAGE_TYPES,
  POPUP_FREQUENCIES,
  POPUP_TRIGGER_TYPES,
  REVIEW_STATUSES,
  SOCIAL_PLATFORMS,
  TEMPLATE_KEYS,
  THEME_KEYS,
  VISIBILITY_RULES,
} from './constants'

export type TemplateKey = (typeof TEMPLATE_KEYS)[number]
export type ReviewStatus = (typeof REVIEW_STATUSES)[number]
export type PageType = (typeof PAGE_TYPES)[number]
export type BlockComponent = (typeof BLOCK_COMPONENTS)[number]
export type ThemeKey = (typeof THEME_KEYS)[number]
export type LinkTarget = (typeof LINK_TARGETS)[number]
export type BannerVariant = (typeof BANNER_VARIANTS)[number]
export type PopupTriggerType = (typeof POPUP_TRIGGER_TYPES)[number]
export type PopupFrequency = (typeof POPUP_FREQUENCIES)[number]
export type InlineBannerLayout = (typeof INLINE_BANNER_LAYOUTS)[number]
export type VisibilityRule = (typeof VISIBILITY_RULES)[number]
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number]

export interface MediaValue {
  url?: string
  alternativeText?: string | null
}

export interface NavLink {
  label: string
  href: string
  target?: LinkTarget
  isButton?: boolean
  highlight?: boolean
}

export interface SocialLink {
  platform: SocialPlatform
  label: string
  href: string
  iconKey?: string
}

export interface FooterLinkGroup {
  title: string
  links: NavLink[]
}

export interface GlobalBanner {
  enabled?: boolean
  text?: string
  linkText?: string
  linkUrl?: string
  themeVariant?: BannerVariant
  startAt?: string | null
  endAt?: string | null
  closable?: boolean
  showOnPages?: string[] | null
  hideOnPages?: string[] | null
}

export interface PopupConfig {
  enabled?: boolean
  title?: string
  description?: string
  image?: MediaValue | null
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  triggerType?: PopupTriggerType
  triggerDelayMs?: number
  triggerScrollPercent?: number
  frequency?: PopupFrequency
  startAt?: string | null
  endAt?: string | null
  themeVariant?: BannerVariant
  showOnMobile?: boolean
  showOnDesktop?: boolean
}

export interface SiteSetting {
  siteName?: string
  logo?: MediaValue | null
  logoDark?: MediaValue | null
  themeKey?: ThemeKey
  headerNavigation?: NavLink[]
  footerNavigationGroups?: FooterLinkGroup[]
  socialLinks?: SocialLink[]
  footerCopyright?: string
  footerDisclaimer?: string
  defaultSeoImage?: MediaValue | null
  topBanner?: GlobalBanner | null
  bottomBanner?: GlobalBanner | null
  globalPopup?: PopupConfig | null
}

export interface HeroPrimaryBlock {
  __component: 'sections.hero-primary'
  title: string
  subtitle?: string
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  badgeText?: string
  heroImage?: MediaValue | null
}

export interface HeroSimpleBlock {
  __component: 'sections.hero-simple'
  title: string
  subtitle?: string
}

export interface StepsBlock {
  __component: 'sections.steps'
  title: string
  items: Array<{
    stepNumber: number
    title: string
    description: string
    image?: MediaValue | null
  }>
}

export interface FeatureGridBlock {
  __component: 'sections.feature-grid'
  title: string
  subtitle?: string
  items: Array<{
    title: string
    description: string
    icon?: MediaValue | null
  }>
}

export interface BeforeAfterGalleryBlock {
  __component: 'sections.before-after-gallery'
  title: string
  items: Array<{
    beforeImage?: MediaValue | null
    afterImage?: MediaValue | null
    caption?: string
  }>
}

export interface UseCasesBlock {
  __component: 'sections.use-cases'
  title: string
  items: Array<{
    title: string
    description: string
    image?: MediaValue | null
  }>
}

export interface FaqBlock {
  __component: 'sections.faq'
  title: string
  items: Array<{
    question: string
    answer: string
  }>
}

export interface CtaBlock {
  __component: 'sections.cta'
  title: string
  description?: string
  buttonText?: string
  buttonLink?: string
  note?: string
}

export interface RichTextBlock {
  __component: 'sections.rich-text'
  title?: string
  content: string
}

export interface TestimonialsBlock {
  __component: 'sections.testimonials'
  title: string
  items: Array<{
    name: string
    role?: string
    content: string
    avatar?: MediaValue | null
  }>
}

export interface InlineBannerBlock {
  __component: 'sections.banner-inline'
  title: string
  description?: string
  badgeText?: string
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  image?: MediaValue | null
  themeVariant?: BannerVariant
  layout?: InlineBannerLayout
  visibilityRule?: VisibilityRule
}

export type PageBlock =
  | HeroPrimaryBlock
  | HeroSimpleBlock
  | StepsBlock
  | FeatureGridBlock
  | BeforeAfterGalleryBlock
  | UseCasesBlock
  | FaqBlock
  | CtaBlock
  | RichTextBlock
  | TestimonialsBlock
  | InlineBannerBlock

export interface Page {
  id?: number
  documentId?: string
  title: string
  slug: string
  pageType: PageType
  templateKey: TemplateKey
  topic: string
  targetKeyword?: string
  excerpt?: string
  seoTitle?: string
  seoDescription?: string
  ogImage?: MediaValue | null
  blocks: PageBlock[]
  isAutoGenerated: boolean
  generationPrompt?: string
  reviewStatus: ReviewStatus
  locale?: string
  themeOverride?: ThemeKey
  pagePopup?: PopupConfig | null
  publishedAt?: string | null
  updatedAt?: string
}
