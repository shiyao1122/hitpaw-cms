export const TEMPLATE_KEYS = [
  'effect_landing_v1',
  'restoration_landing_v1',
  'generator_landing_v1',
] as const

export const THEME_KEYS = ['default', 'hitpaw-light', 'campaign-dark'] as const

export const LINK_TARGETS = ['_self', '_blank'] as const

export const BANNER_VARIANTS = ['default', 'promo', 'urgent', 'soft'] as const

export const POPUP_TRIGGER_TYPES = ['delay', 'scroll', 'exit_intent', 'immediate'] as const

export const POPUP_FREQUENCIES = ['once', 'session', 'always'] as const

export const INLINE_BANNER_LAYOUTS = ['horizontal', 'centered'] as const

export const VISIBILITY_RULES = ['all', 'desktop', 'mobile'] as const

export const SOCIAL_PLATFORMS = ['x', 'facebook', 'instagram', 'youtube', 'tiktok', 'linkedin', 'discord'] as const

export const REVIEW_STATUSES = ['draft', 'pending', 'approved', 'rejected'] as const

export const PAGE_TYPES = ['template_generated', 'manual_builder', 'hybrid'] as const

export const BLOCK_COMPONENTS = [
  'sections.hero-primary',
  'sections.hero-simple',
  'sections.steps',
  'sections.feature-grid',
  'sections.before-after-gallery',
  'sections.use-cases',
  'sections.faq',
  'sections.cta',
  'sections.rich-text',
  'sections.testimonials',
  'sections.banner-inline',
] as const

export const TEMPLATE_BLOCK_ORDER = {
  effect_landing_v1: [
    'sections.hero-primary',
    'sections.steps',
    'sections.feature-grid',
    'sections.rich-text',
    'sections.faq',
    'sections.cta',
  ],
  restoration_landing_v1: [
    'sections.hero-primary',
    'sections.before-after-gallery',
    'sections.feature-grid',
    'sections.rich-text',
    'sections.faq',
    'sections.cta',
  ],
  generator_landing_v1: [
    'sections.hero-primary',
    'sections.steps',
    'sections.use-cases',
    'sections.feature-grid',
    'sections.faq',
    'sections.cta',
  ],
} as const

export const TEMPLATE_OPTIONAL_BLOCKS: Partial<Record<keyof typeof TEMPLATE_BLOCK_ORDER, readonly string[]>> = {
  effect_landing_v1: ['sections.rich-text'],
  restoration_landing_v1: ['sections.rich-text'],
}

export const TEMPLATE_OPTIONAL_SLOT_BLOCKS: Partial<
  Record<keyof typeof TEMPLATE_BLOCK_ORDER, ReadonlyArray<{ component: string; after: string }>>
> = {
  effect_landing_v1: [{ component: 'sections.banner-inline', after: 'sections.hero-primary' }],
  restoration_landing_v1: [{ component: 'sections.banner-inline', after: 'sections.hero-primary' }],
  generator_landing_v1: [{ component: 'sections.banner-inline', after: 'sections.hero-primary' }],
}

export const TEMPLATE_CLASSIFICATION_RULES = [
  {
    templateKey: 'effect_landing_v1',
    keywords: ['kiss', 'hug', 'fight', 'dance', 'effect'],
  },
  {
    templateKey: 'restoration_landing_v1',
    keywords: ['restore', 'old photo', 'repair', 'unblur', 'colorize'],
  },
  {
    templateKey: 'generator_landing_v1',
    keywords: ['generator', 'create video', 'text to video', 'image to video'],
  },
] as const
