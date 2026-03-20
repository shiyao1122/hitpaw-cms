import { z } from 'zod'

import {
  BANNER_VARIANTS,
  BLOCK_COMPONENTS,
  INLINE_BANNER_LAYOUTS,
  LINK_TARGETS,
  PAGE_TYPES,
  POPUP_FREQUENCIES,
  POPUP_TRIGGER_TYPES,
  REVIEW_STATUSES,
  SOCIAL_PLATFORMS,
  TEMPLATE_BLOCK_ORDER,
  TEMPLATE_KEYS,
  TEMPLATE_OPTIONAL_BLOCKS,
  TEMPLATE_OPTIONAL_SLOT_BLOCKS,
  THEME_KEYS,
  VISIBILITY_RULES,
} from './constants'
import type { Page, PageBlock, SiteSetting, TemplateKey } from './types'

const mediaSchema = z
  .object({
    url: z.string().url().optional(),
    alternativeText: z.string().nullable().optional(),
  })
  .passthrough()

const baseBlockSchema = z.object({
  __component: z.enum(BLOCK_COMPONENTS),
})

const navLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  target: z.enum(LINK_TARGETS).optional(),
  isButton: z.boolean().optional(),
  highlight: z.boolean().optional(),
})

const socialLinkSchema = z.object({
  platform: z.enum(SOCIAL_PLATFORMS),
  label: z.string().min(1),
  href: z.string().min(1),
  iconKey: z.string().optional(),
})

const footerLinkGroupSchema = z.object({
  title: z.string().min(1),
  links: z.array(navLinkSchema).default([]),
})

const globalBannerSchema = z.object({
  enabled: z.boolean().optional(),
  text: z.string().optional(),
  linkText: z.string().optional(),
  linkUrl: z.string().optional(),
  themeVariant: z.enum(BANNER_VARIANTS).optional(),
  startAt: z.string().nullable().optional(),
  endAt: z.string().nullable().optional(),
  closable: z.boolean().optional(),
  showOnPages: z.array(z.string()).nullable().optional(),
  hideOnPages: z.array(z.string()).nullable().optional(),
})

export const popupConfigSchema = z.object({
  enabled: z.boolean().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  image: mediaSchema.nullable().optional(),
  primaryButtonText: z.string().optional(),
  primaryButtonLink: z.string().optional(),
  secondaryButtonText: z.string().optional(),
  secondaryButtonLink: z.string().optional(),
  triggerType: z.enum(POPUP_TRIGGER_TYPES).optional(),
  triggerDelayMs: z.number().int().nonnegative().optional(),
  triggerScrollPercent: z.number().int().min(0).max(100).optional(),
  frequency: z.enum(POPUP_FREQUENCIES).optional(),
  startAt: z.string().nullable().optional(),
  endAt: z.string().nullable().optional(),
  themeVariant: z.enum(BANNER_VARIANTS).optional(),
  showOnMobile: z.boolean().optional(),
  showOnDesktop: z.boolean().optional(),
})

export const siteSettingSchema = z.object({
  siteName: z.string().optional(),
  logo: mediaSchema.nullable().optional(),
  logoDark: mediaSchema.nullable().optional(),
  themeKey: z.enum(THEME_KEYS).optional(),
  headerNavigation: z.array(navLinkSchema).optional(),
  footerNavigationGroups: z.array(footerLinkGroupSchema).optional(),
  socialLinks: z.array(socialLinkSchema).optional(),
  footerCopyright: z.string().optional(),
  footerDisclaimer: z.string().optional(),
  defaultSeoImage: mediaSchema.nullable().optional(),
  topBanner: globalBannerSchema.nullable().optional(),
  bottomBanner: globalBannerSchema.nullable().optional(),
  globalPopup: popupConfigSchema.nullable().optional(),
})

const heroPrimarySchema = baseBlockSchema.extend({
  __component: z.literal('sections.hero-primary'),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  primaryButtonText: z.string().optional(),
  primaryButtonLink: z.string().optional(),
  secondaryButtonText: z.string().optional(),
  secondaryButtonLink: z.string().optional(),
  badgeText: z.string().optional(),
  heroImage: mediaSchema.nullable().optional(),
})

const heroSimpleSchema = baseBlockSchema.extend({
  __component: z.literal('sections.hero-simple'),
  title: z.string().min(1),
  subtitle: z.string().optional(),
})

const stepsSchema = baseBlockSchema.extend({
  __component: z.literal('sections.steps'),
  title: z.string().min(1),
  items: z.array(
    z.object({
      stepNumber: z.number().int().positive(),
      title: z.string().min(1),
      description: z.string().min(1),
      image: mediaSchema.nullable().optional(),
    }),
  ).min(1),
})

const featureGridSchema = baseBlockSchema.extend({
  __component: z.literal('sections.feature-grid'),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      icon: mediaSchema.nullable().optional(),
    }),
  ).min(1),
})

const beforeAfterGallerySchema = baseBlockSchema.extend({
  __component: z.literal('sections.before-after-gallery'),
  title: z.string().min(1),
  items: z.array(
    z.object({
      beforeImage: mediaSchema.nullable().optional(),
      afterImage: mediaSchema.nullable().optional(),
      caption: z.string().optional(),
    }),
  ),
})

const useCasesSchema = baseBlockSchema.extend({
  __component: z.literal('sections.use-cases'),
  title: z.string().min(1),
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      image: mediaSchema.nullable().optional(),
    }),
  ).min(1),
})

const faqSchema = baseBlockSchema.extend({
  __component: z.literal('sections.faq'),
  title: z.string().min(1),
  items: z.array(
    z.object({
      question: z.string().min(1),
      answer: z.string().min(1),
    }),
  ).min(1),
})

const ctaSchema = baseBlockSchema.extend({
  __component: z.literal('sections.cta'),
  title: z.string().min(1),
  description: z.string().optional(),
  buttonText: z.string().optional(),
  buttonLink: z.string().optional(),
  note: z.string().optional(),
})

const richTextSchema = baseBlockSchema.extend({
  __component: z.literal('sections.rich-text'),
  title: z.string().optional(),
  content: z.string().min(1),
})

const testimonialsSchema = baseBlockSchema.extend({
  __component: z.literal('sections.testimonials'),
  title: z.string().min(1),
  items: z.array(
    z.object({
      name: z.string().min(1),
      role: z.string().optional(),
      content: z.string().min(1),
      avatar: mediaSchema.nullable().optional(),
    }),
  ).min(1),
})

const inlineBannerSchema = baseBlockSchema.extend({
  __component: z.literal('sections.banner-inline'),
  title: z.string().min(1),
  description: z.string().optional(),
  badgeText: z.string().optional(),
  primaryButtonText: z.string().optional(),
  primaryButtonLink: z.string().optional(),
  secondaryButtonText: z.string().optional(),
  secondaryButtonLink: z.string().optional(),
  image: mediaSchema.nullable().optional(),
  themeVariant: z.enum(BANNER_VARIANTS).optional(),
  layout: z.enum(INLINE_BANNER_LAYOUTS).optional(),
  visibilityRule: z.enum(VISIBILITY_RULES).optional(),
})

export const blockSchema = z.discriminatedUnion('__component', [
  heroPrimarySchema,
  heroSimpleSchema,
  stepsSchema,
  featureGridSchema,
  beforeAfterGallerySchema,
  useCasesSchema,
  faqSchema,
  ctaSchema,
  richTextSchema,
  testimonialsSchema,
  inlineBannerSchema,
])

export const pageSchema = z.object({
  id: z.number().int().positive().optional(),
  documentId: z.string().optional(),
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  pageType: z.enum(PAGE_TYPES),
  templateKey: z.enum(TEMPLATE_KEYS),
  topic: z.string().min(1),
  targetKeyword: z.string().optional(),
  excerpt: z.string().optional(),
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().max(160).optional(),
  ogImage: mediaSchema.nullable().optional(),
  blocks: z.array(blockSchema).min(1),
  isAutoGenerated: z.boolean(),
  generationPrompt: z.string().optional(),
  reviewStatus: z.enum(REVIEW_STATUSES),
  locale: z.string().optional(),
  themeOverride: z.enum(THEME_KEYS).optional(),
  pagePopup: popupConfigSchema.nullable().optional(),
  publishedAt: z.string().nullable().optional(),
  updatedAt: z.string().optional(),
})

const normalizeBlocks = (templateKey: TemplateKey, blocks: PageBlock[]) => {
  const expectedOrder = [...TEMPLATE_BLOCK_ORDER[templateKey]] as string[]
  const optional = new Set<string>([...(TEMPLATE_OPTIONAL_BLOCKS[templateKey] ?? [])])
  const actual = blocks.map((block) => block.__component)
  const slotBlocks = TEMPLATE_OPTIONAL_SLOT_BLOCKS[templateKey] ?? []
  const normalizedActual = [...actual]

  for (const slotRule of slotBlocks) {
    const indexes = normalizedActual.reduce<number[]>((matches, component, index) => {
      if (component === slotRule.component) {
        matches.push(index)
      }

      return matches
    }, [])

    if (indexes.length === 0) {
      continue
    }

    if (indexes.length > 1) {
      return {
        actual,
        expected: expectedOrder,
      }
    }

    const anchorIndex = normalizedActual.indexOf(slotRule.after as PageBlock['__component'])
    const slotIndex = indexes[0]

    if (anchorIndex < 0 || slotIndex !== anchorIndex + 1) {
      return {
        actual,
        expected: expectedOrder,
      }
    }

    normalizedActual.splice(slotIndex, 1)
  }

  const filteredExpected = expectedOrder.filter(
    (component) => !optional.has(component) || normalizedActual.includes(component as PageBlock['__component']),
  )
  return {
    actual: normalizedActual,
    expected: filteredExpected,
  }
}

export const validateTemplateBlocks = (templateKey: TemplateKey, blocks: PageBlock[]) => {
  const { actual, expected } = normalizeBlocks(templateKey, blocks)
  return expected.length === actual.length && expected.every((component, index) => actual[index] === component)
}

export const parsePage = (input: unknown): Page => {
  const page = pageSchema.parse(input)

  if (!validateTemplateBlocks(page.templateKey, page.blocks)) {
    throw new Error(`Blocks do not match template ${page.templateKey}`)
  }

  if (page.isAutoGenerated && page.reviewStatus !== 'pending') {
    throw new Error('Auto-generated pages must stay pending before review')
  }

  return page
}

export const parseSiteSetting = (input: unknown): SiteSetting => siteSettingSchema.parse(input)
