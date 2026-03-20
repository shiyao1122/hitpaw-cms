import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsBannerInline extends Struct.ComponentSchema {
  collectionName: 'components_sections_banner_inlines';
  info: {
    displayName: 'Banner Inline';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    layout: Schema.Attribute.Enumeration<['horizontal', 'centered']> &
      Schema.Attribute.DefaultTo<'horizontal'>;
    primaryButtonLink: Schema.Attribute.String;
    primaryButtonText: Schema.Attribute.String;
    secondaryButtonLink: Schema.Attribute.String;
    secondaryButtonText: Schema.Attribute.String;
    themeVariant: Schema.Attribute.Enumeration<
      ['default', 'promo', 'urgent', 'soft']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    visibilityRule: Schema.Attribute.Enumeration<['all', 'desktop', 'mobile']> &
      Schema.Attribute.DefaultTo<'all'>;
  };
}

export interface SectionsBeforeAfterGallery extends Struct.ComponentSchema {
  collectionName: 'components_sections_before_after_galleries';
  info: {
    displayName: 'Before After Gallery';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.before-after-item', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    note: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.faq-item', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFeatureGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_grids';
  info: {
    displayName: 'Feature Grid';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.feature-item', true> &
      Schema.Attribute.Required;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHeroPrimary extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_primaries';
  info: {
    displayName: 'Hero Primary';
  };
  attributes: {
    badgeText: Schema.Attribute.String;
    heroImage: Schema.Attribute.Media<'images'>;
    primaryButtonLink: Schema.Attribute.String;
    primaryButtonText: Schema.Attribute.String;
    secondaryButtonLink: Schema.Attribute.String;
    secondaryButtonText: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHeroSimple extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero_simples';
  info: {
    displayName: 'Hero Simple';
  };
  attributes: {
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsRelatedEffects extends Struct.ComponentSchema {
  collectionName: 'components_sections_related_effects';
  info: {
    displayName: 'Related Rffects';
    icon: 'alien';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.link-pill', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsRichText extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_texts';
  info: {
    displayName: 'Rich Text';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface SectionsSteps extends Struct.ComponentSchema {
  collectionName: 'components_sections_steps';
  info: {
    displayName: 'Steps';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.step-item', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials';
  info: {
    displayName: 'Testimonials';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.testimonial-item', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsUseCases extends Struct.ComponentSchema {
  collectionName: 'components_sections_use_cases';
  info: {
    displayName: 'Use Cases';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.use-case-item', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedBeforeAfterItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_before_after_items';
  info: {
    displayName: 'Before After Item';
  };
  attributes: {
    afterImage: Schema.Attribute.Media<'images'>;
    beforeImage: Schema.Attribute.Media<'images'>;
    caption: Schema.Attribute.String;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.RichText & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_items';
  info: {
    displayName: 'Feature Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFooterLinkGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_link_groups';
  info: {
    displayName: 'Footer Link Group';
  };
  attributes: {
    links: Schema.Attribute.Component<'shared.nav-link', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedGlobalBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_global_banners';
  info: {
    displayName: 'Global Banner';
  };
  attributes: {
    closable: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    endAt: Schema.Attribute.DateTime;
    hideOnPages: Schema.Attribute.JSON;
    linkText: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    showOnPages: Schema.Attribute.JSON;
    startAt: Schema.Attribute.DateTime;
    text: Schema.Attribute.String;
    themeVariant: Schema.Attribute.Enumeration<
      ['default', 'promo', 'urgent', 'soft']
    > &
      Schema.Attribute.DefaultTo<'default'>;
  };
}

export interface SharedLinkPill extends Struct.ComponentSchema {
  collectionName: 'components_shared_link_pills';
  info: {
    displayName: 'Link Pill';
    icon: 'alien';
  };
  attributes: {
    buttonHref: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    describe: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    lable: Schema.Attribute.String;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    displayName: 'Nav Link';
  };
  attributes: {
    highlight: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    isButton: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    target: Schema.Attribute.Enumeration<['_self', '_blank']> &
      Schema.Attribute.DefaultTo<'_self'>;
  };
}

export interface SharedPopupConfig extends Struct.ComponentSchema {
  collectionName: 'components_shared_popup_configs';
  info: {
    displayName: 'Popup Config';
  };
  attributes: {
    description: Schema.Attribute.Text;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    endAt: Schema.Attribute.DateTime;
    frequency: Schema.Attribute.Enumeration<['once', 'session', 'always']> &
      Schema.Attribute.DefaultTo<'once'>;
    image: Schema.Attribute.Media<'images'>;
    primaryButtonLink: Schema.Attribute.String;
    primaryButtonText: Schema.Attribute.String;
    secondaryButtonLink: Schema.Attribute.String;
    secondaryButtonText: Schema.Attribute.String;
    showOnDesktop: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showOnMobile: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    startAt: Schema.Attribute.DateTime;
    themeVariant: Schema.Attribute.Enumeration<
      ['default', 'promo', 'urgent', 'soft']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    title: Schema.Attribute.String;
    triggerDelayMs: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1200>;
    triggerScrollPercent: Schema.Attribute.Integer &
      Schema.Attribute.DefaultTo<50>;
    triggerType: Schema.Attribute.Enumeration<
      ['delay', 'scroll', 'exit_intent', 'immediate']
    > &
      Schema.Attribute.DefaultTo<'delay'>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    iconKey: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    platform: Schema.Attribute.Enumeration<
      ['x', 'facebook', 'instagram', 'youtube', 'tiktok', 'linkedin', 'discord']
    > &
      Schema.Attribute.Required;
  };
}

export interface SharedStepItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_step_items';
  info: {
    displayName: 'Step Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    stepNumber: Schema.Attribute.Integer & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonial_items';
  info: {
    displayName: 'Testimonial Item';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String;
  };
}

export interface SharedUseCaseItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_use_case_items';
  info: {
    displayName: 'Use Case Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.banner-inline': SectionsBannerInline;
      'sections.before-after-gallery': SectionsBeforeAfterGallery;
      'sections.cta': SectionsCta;
      'sections.faq': SectionsFaq;
      'sections.feature-grid': SectionsFeatureGrid;
      'sections.hero-primary': SectionsHeroPrimary;
      'sections.hero-simple': SectionsHeroSimple;
      'sections.related-effects': SectionsRelatedEffects;
      'sections.rich-text': SectionsRichText;
      'sections.steps': SectionsSteps;
      'sections.testimonials': SectionsTestimonials;
      'sections.use-cases': SectionsUseCases;
      'shared.before-after-item': SharedBeforeAfterItem;
      'shared.faq-item': SharedFaqItem;
      'shared.feature-item': SharedFeatureItem;
      'shared.footer-link-group': SharedFooterLinkGroup;
      'shared.global-banner': SharedGlobalBanner;
      'shared.link-pill': SharedLinkPill;
      'shared.nav-link': SharedNavLink;
      'shared.popup-config': SharedPopupConfig;
      'shared.social-link': SharedSocialLink;
      'shared.step-item': SharedStepItem;
      'shared.testimonial-item': SharedTestimonialItem;
      'shared.use-case-item': SharedUseCaseItem;
    }
  }
}
