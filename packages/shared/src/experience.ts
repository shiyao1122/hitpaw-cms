import type { InlineBannerBlock, Page, PopupConfig, TemplateKey, ThemeKey } from './types'

interface PageExperience {
  themeOverride: ThemeKey
  pagePopup: PopupConfig
  inlineBanner: InlineBannerBlock
}

interface BuildPageExperienceInput {
  templateKey: TemplateKey
  topic: string
  cta: string
}

const formatTopic = (topic: string) =>
  topic
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const buildPopup = (title: string, description: string, cta: string, themeVariant: PopupConfig['themeVariant']): PopupConfig => ({
  enabled: true,
  title,
  description,
  primaryButtonText: cta,
  primaryButtonLink: '#cta',
  secondaryButtonText: 'See Pricing',
  secondaryButtonLink: '#pricing',
  triggerType: 'delay',
  triggerDelayMs: 1800,
  triggerScrollPercent: 50,
  frequency: 'session',
  themeVariant,
  showOnMobile: true,
  showOnDesktop: true,
})

export const buildPageExperience = (input: BuildPageExperienceInput): PageExperience => {
  const topicLabel = formatTopic(input.topic)

  switch (input.templateKey) {
    case 'effect_landing_v1':
      return {
        themeOverride: 'hitpaw-light',
        pagePopup: buildPopup(
          `Create ${topicLabel} Faster with HitPaw`,
          'Turn a single photo into a polished AI video effect with one workflow built for social-ready output.',
          input.cta,
          'promo',
        ),
        inlineBanner: {
          __component: 'sections.banner-inline',
          title: 'Explore More Viral AI Video Effects',
          description: 'Expand beyond a single effect with AI Hug, AI Fight, AI Dance, and more ready-made styles.',
          badgeText: 'Video Effects',
          primaryButtonText: input.cta,
          primaryButtonLink: '#cta',
          secondaryButtonText: 'View More Effects',
          secondaryButtonLink: '#effects',
          themeVariant: 'promo',
          layout: 'horizontal',
          visibilityRule: 'all',
        },
      }
    case 'restoration_landing_v1':
      return {
        themeOverride: 'default',
        pagePopup: buildPopup(
          `Restore ${topicLabel} Online`,
          'Recover blurry, scratched, or faded images with the same online editing flow used across HitPaw image tools.',
          input.cta,
          'soft',
        ),
        inlineBanner: {
          __component: 'sections.banner-inline',
          title: 'Upgrade to Batch Photo Restoration',
          description: 'Process old family albums, portraits, and damaged scans with an editor workflow built for faster cleanup.',
          badgeText: 'Photo AI',
          primaryButtonText: input.cta,
          primaryButtonLink: '#cta',
          secondaryButtonText: 'See Image Tools',
          secondaryButtonLink: '#features',
          themeVariant: 'soft',
          layout: 'horizontal',
          visibilityRule: 'all',
        },
      }
    case 'generator_landing_v1':
    default:
      return {
        themeOverride: 'campaign-dark',
        pagePopup: buildPopup(
          `Launch ${topicLabel} with Premium Models`,
          'Promote higher-output plans, premium exports, and supported model coverage without editing the page body.',
          input.cta,
          'default',
        ),
        inlineBanner: {
          __component: 'sections.banner-inline',
          title: 'Unlock More Models and Longer Generations',
          description: 'Promote premium plans for advanced models, longer outputs, and faster render queues directly inside the page.',
          badgeText: 'Generator Upgrade',
          primaryButtonText: input.cta,
          primaryButtonLink: '#cta',
          secondaryButtonText: 'Compare Plans',
          secondaryButtonLink: '#pricing',
          themeVariant: 'default',
          layout: 'horizontal',
          visibilityRule: 'all',
        },
      }
  }
}

export const injectExperienceIntoPage = (
  page: Page,
  experience: PageExperience,
): Page => {
  const hasInlineBanner = page.blocks.some((block) => block.__component === 'sections.banner-inline')
  const heroIndex = page.blocks.findIndex((block) => block.__component === 'sections.hero-primary')
  const blocks = [...page.blocks]

  if (!hasInlineBanner && heroIndex >= 0) {
    blocks.splice(heroIndex + 1, 0, experience.inlineBanner)
  }

  return {
    ...page,
    themeOverride: page.themeOverride ?? experience.themeOverride,
    pagePopup: page.pagePopup ?? experience.pagePopup,
    blocks,
  }
}
