# Operator Guide: Site Setting, Banner, and Popup Maintenance

## Purpose
This guide is for operators and editors who maintain the global site shell in Strapi without editing code.

The main entry is:
- `Strapi Admin -> Content Manager -> Single Types -> Site Setting`

## What lives in Site Setting

### Header
Use these fields to manage the global header:
- `siteName`
- `logo`
- `headerNavigation`

Recommended usage:
- keep the first 3 to 5 header links focused on primary journeys
- reserve button-style links for pricing, download, or launch campaigns
- use `_blank` only for external pages

### Footer
Use these fields to manage the global footer:
- `footerNavigationGroups`
- `socialLinks`
- `footerCopyright`
- `footerDisclaimer`

Recommended usage:
- group links by clear intent such as `Get Started`, `Support`, `Company`
- avoid adding campaign links in the footer unless they are long-running
- keep legal and support links stable

### Global Theme
Use:
- `themeKey`

Current options:
- `default`
- `hitpaw-light`
- `campaign-dark`

Recommended usage:
- use `hitpaw-light` as the normal business theme
- use `campaign-dark` only for campaign-heavy periods or special launches

## Global Banner Maintenance

### Top Banner
Field:
- `topBanner`

Typical uses:
- model support announcements
- launch promotions
- pricing discounts
- temporary seasonal campaigns

Recommended field usage:
- `enabled`: turn on or off quickly
- `text`: keep short and direct
- `linkText`: one action only
- `linkUrl`: link to the most relevant landing page
- `themeVariant`: use `promo` for sales, `soft` for product updates, `urgent` for time-sensitive notices
- `closable`: enable for promotional banners

### Bottom Banner
Field:
- `bottomBanner`

Typical uses:
- sticky upgrade reminder
- campaign CTA
- free tool to paid conversion reminder

Recommended rule:
- use bottom banner for one conversion-focused message only

## Global Popup Maintenance

Field:
- `globalPopup`

Typical uses:
- pricing upgrade
- webinar signup
- product launch
- limited-time discount

Recommended field usage:
- `triggerType=delay` for most cases
- `triggerDelayMs=1500 to 2500` for marketing pages
- `frequency=session` for promotions that should not annoy users
- `primaryButtonText`: direct conversion action
- `secondaryButtonText`: softer fallback action

Avoid:
- immediate popup on every page unless it is a major launch
- stacking popup copy with too many CTAs

## Page-Level Overrides

Operators can also edit individual pages under:
- `Content Manager -> Collection Types -> Page`

Useful page-level fields:
- `themeOverride`
- `pagePopup`
- `blocks -> sections.banner-inline`

Priority rules:
- page popup overrides global popup
- page theme overrides global theme
- inline banner only affects that one page

Use page-level overrides when:
- a single landing page needs a specific campaign
- a keyword page has a dedicated offer
- a launch page needs different theming from the rest of the site

## Recommended Workflow

### For a site-wide promotion
1. Update `topBanner` or `bottomBanner` in `Site Setting`
2. Update `globalPopup` if needed
3. Publish `Site Setting`
4. Refresh the frontend and verify the target page

### For a single campaign page
1. Open the target `Page`
2. Add or update `sections.banner-inline`
3. Add or update `pagePopup`
4. Optionally set `themeOverride`
5. Publish the page
6. Verify the frontend route

## Safe Editing Checklist
- confirm external links open in a new tab
- keep banner text under one line when possible
- keep popup title short and CTA-driven
- make sure only one primary action is emphasized
- publish and verify on the frontend after each major change

## Validation Routes
Use these routes for quick checks:
- `/site-shell-demo`
- `/ai-kiss-video-generator-reference-test`

## Escalate to Development When
- a new theme variant is needed
- a new banner or popup layout is needed
- global shell logic needs targeting rules beyond the current fields
- a new template needs different allowed inline-banner placement
