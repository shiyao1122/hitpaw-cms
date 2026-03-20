# Site Setting, Banner, Popup, and Theme Development Spec

## Goal
Add a reusable site shell and presentation system on top of the current `page + blocks` architecture.

The implementation introduces:
- a Strapi single type for site-level content
- page-level inline promo banners
- global top and bottom announcement banners
- popup support at both site and page scope
- a theme token system shared by Nuxt CSS variables and Tailwind config

## Scope
- Keep `page` focused on page content and page-scoped presentation overrides.
- Move header, footer, global banners, and default popup behavior into `site-setting`.
- Keep AI generation and template validation compatible with the current page model.
- Do not add multi-language or per-user personalization in this phase.

## Content Model

### Site Setting
Create a Strapi single type: `site-setting`.

Fields:
- `siteName`: string, required
- `logo`: media image
- `logoDark`: media image, optional
- `themeKey`: enum `default | hitpaw-light | campaign-dark`
- `headerNavigation`: repeatable component `shared.nav-link`
- `footerNavigationGroups`: repeatable component `shared.footer-link-group`
- `socialLinks`: repeatable component `shared.social-link`
- `footerCopyright`: string
- `footerDisclaimer`: rich text
- `defaultSeoImage`: media image
- `topBanner`: component `shared.global-banner`
- `bottomBanner`: component `shared.global-banner`
- `globalPopup`: component `shared.popup-config`

### Page Updates
Extend the page content type with:
- `themeOverride`: enum `default | hitpaw-light | campaign-dark`, optional
- `pagePopup`: component `shared.popup-config`, optional
- `blocks`: allow `sections.banner-inline`

### Shared Components

#### `shared.nav-link`
- `label`: string
- `href`: string
- `target`: enum `_self | _blank`
- `isButton`: boolean
- `highlight`: boolean

#### `shared.social-link`
- `platform`: enum `x | facebook | instagram | youtube | tiktok | linkedin | discord`
- `label`: string
- `href`: string
- `iconKey`: string

#### `shared.footer-link-group`
- `title`: string
- `links`: repeatable component `shared.nav-link`

#### `shared.global-banner`
- `enabled`: boolean
- `text`: string
- `linkText`: string
- `linkUrl`: string
- `themeVariant`: enum `default | promo | urgent | soft`
- `startAt`: datetime
- `endAt`: datetime
- `closable`: boolean
- `showOnPages`: JSON array of slug strings
- `hideOnPages`: JSON array of slug strings

#### `shared.popup-config`
- `enabled`: boolean
- `title`: string
- `description`: text
- `image`: media image
- `primaryButtonText`: string
- `primaryButtonLink`: string
- `secondaryButtonText`: string
- `secondaryButtonLink`: string
- `triggerType`: enum `delay | scroll | exit_intent | immediate`
- `triggerDelayMs`: integer
- `triggerScrollPercent`: integer
- `frequency`: enum `once | session | always`
- `startAt`: datetime
- `endAt`: datetime
- `themeVariant`: enum `default | promo | urgent | soft`
- `showOnMobile`: boolean
- `showOnDesktop`: boolean

#### `sections.banner-inline`
- `title`: string
- `description`: text
- `badgeText`: string
- `primaryButtonText`: string
- `primaryButtonLink`: string
- `secondaryButtonText`: string
- `secondaryButtonLink`: string
- `image`: media image
- `themeVariant`: enum `default | promo | urgent | soft`
- `layout`: enum `horizontal | centered`
- `visibilityRule`: enum `all | desktop | mobile`

## Frontend Behavior

### Data Flow
- Add `/api/site-setting` in Nuxt to fetch and normalize the single type.
- Keep `/api/page/[slug]` for page content.
- `app.vue` fetches site setting once per request and applies:
  - site theme
  - header
  - footer
  - global top banner
  - global bottom banner
  - fallback popup
- `[slug].vue` fetches the page and exposes page-level popup and theme override.

### Rendering Priority
- theme: `page.themeOverride > siteSetting.themeKey > default`
- popup: `page.pagePopup > siteSetting.globalPopup`
- inline banner is rendered inside `page.blocks`
- global banners render outside page content

### Banner Visibility Rules
For global banners:
- only show when `enabled = true`
- only show inside `startAt/endAt` if provided
- respect `showOnPages` whitelist first
- respect `hideOnPages` blacklist second
- when `closable`, persist dismissal in `localStorage`

### Popup Rules
- `immediate`: show after initial hydration
- `delay`: show after `triggerDelayMs`
- `scroll`: show after the configured scroll percentage
- `exit_intent`: only desktop, on mouse leave near viewport top
- frequency storage:
  - `once`: localStorage
  - `session`: sessionStorage
  - `always`: no persistence

## Theme System

### Shared Theme Registry
Add `THEME_KEYS` and a theme token registry in `packages/shared`.

Each theme contains:
- `name`
- `colors`
  - `bg`
  - `surface`
  - `surfaceSoft`
  - `surfaceStrong`
  - `text`
  - `muted`
  - `border`
  - `primary`
  - `primaryHover`
  - `accent`
  - `accentSoft`
  - `warm`
  - `warmSoft`
- `radius`
- `shadow`
- `fonts`

### CSS Variable Contract
Nuxt applies the active theme to the app shell using `data-theme="<themeKey>"`.

CSS variables:
- `--bg`
- `--surface`
- `--surface-soft`
- `--surface-strong`
- `--text`
- `--muted`
- `--border`
- `--primary`
- `--primary-hover`
- `--accent`
- `--accent-soft`
- `--warm`
- `--warm-soft`
- `--radius-card`
- `--radius-pill`
- `--shadow-card`
- `--shadow-popup`
- `--font-heading`
- `--font-body`

### Tailwind
Add a Tailwind config mapped to CSS variables so future section work can use utilities without hard-coded hex values.

Examples:
- `colors.primary = "rgb(var(--tw-color-primary) / <alpha-value>)"`
- `colors.text = "rgb(var(--tw-color-text) / <alpha-value>)"`
- `borderRadius.card = "var(--radius-card)"`
- `boxShadow.card = "var(--shadow-card)"`
- `fontFamily.heading = ["var(--font-heading)"]`
- `fontFamily.body = ["var(--font-body)"]`

Nuxt can continue using authored CSS for existing sections while Tailwind is introduced incrementally.

## Validation Rules
- `site-setting` is optional for local startup, but frontend should fall back to safe defaults.
- page popup and global popup share the same schema and renderer.
- inline banner must not break the existing template rendering pipeline.
- template validation remains strict only for `isAutoGenerated = true`.

## Delivery Order
1. Shared constants, types, schemas, and theme registry
2. Strapi single type and component schemas
3. Nuxt site-setting API and app shell
4. Inline banner and popup components
5. Theme application and Tailwind config
6. Build and typecheck verification

## Windmill Integration
- `generate_page_json.ts` should only generate the page core structure.
- `decorate_page_experience.ts` injects deterministic experience-layer fields:
  - `themeOverride`
  - `pagePopup`
  - `sections.banner-inline`
- `validate_page_json.ts` remains the final contract check before writing to Strapi.
- Template validation must allow `sections.banner-inline` only in the approved slot after `sections.hero-primary`.

## Business Defaults
For the current HitPaw-oriented business setup:
- `site-setting` should mirror the real online AI tools business structure:
  - AI Tools
  - Video Effects
  - Features
  - Pricing
  - Support / Company footer groups
- `site-shell-demo` should act as the primary validation page for:
  - global header/footer
  - top and bottom campaign banners
  - page-level inline banner
  - page-level popup override
  - theme override behavior
