import type { ThemeKey } from './types'

export interface ThemeTokens {
  name: string
  colors: {
    bg: string
    surface: string
    surfaceSoft: string
    surfaceStrong: string
    text: string
    muted: string
    border: string
    primary: string
    primaryHover: string
    accent: string
    accentSoft: string
    warm: string
    warmSoft: string
  }
  radius: {
    card: string
    pill: string
  }
  shadow: {
    card: string
    popup: string
  }
  fonts: {
    heading: string
    body: string
  }
}

export const THEME_TOKENS: Record<ThemeKey, ThemeTokens> = {
  default: {
    name: 'Default',
    colors: {
      bg: '#f5f7ff',
      surface: '#ffffff',
      surfaceSoft: '#f8fbff',
      surfaceStrong: '#edf3ff',
      text: '#101828',
      muted: '#5b6476',
      border: '#d8e2f2',
      primary: '#4f46e5',
      primaryHover: '#372fc7',
      accent: '#4f46e5',
      accentSoft: '#eef0ff',
      warm: '#ff8b2c',
      warmSoft: '#fff1e2',
    },
    radius: {
      card: '28px',
      pill: '999px',
    },
    shadow: {
      card: '0 22px 60px rgba(77, 96, 130, 0.08)',
      popup: '0 32px 80px rgba(16, 24, 40, 0.22)',
    },
    fonts: {
      heading: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
      body: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    },
  },
  'hitpaw-light': {
    name: 'HitPaw Light',
    colors: {
      bg: '#f7f4ee',
      surface: '#ffffff',
      surfaceSoft: '#fff9f2',
      surfaceStrong: '#fff0df',
      text: '#1f2431',
      muted: '#656f83',
      border: '#f2dcc0',
      primary: '#ff8a2a',
      primaryHover: '#ef6d18',
      accent: '#355ff3',
      accentSoft: '#eef2ff',
      warm: '#ff8a2a',
      warmSoft: '#fff2e4',
    },
    radius: {
      card: '28px',
      pill: '999px',
    },
    shadow: {
      card: '0 24px 64px rgba(255, 138, 42, 0.12)',
      popup: '0 36px 84px rgba(31, 36, 49, 0.24)',
    },
    fonts: {
      heading: '"Trebuchet MS", "Segoe UI", sans-serif',
      body: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    },
  },
  'campaign-dark': {
    name: 'Campaign Dark',
    colors: {
      bg: '#0e1324',
      surface: '#131a2f',
      surfaceSoft: '#18213d',
      surfaceStrong: '#202b4e',
      text: '#f5f7ff',
      muted: '#b8c0dc',
      border: '#2e3a62',
      primary: '#7c95ff',
      primaryHover: '#99adff',
      accent: '#91d2ff',
      accentSoft: '#1b2747',
      warm: '#ff9961',
      warmSoft: '#332316',
    },
    radius: {
      card: '28px',
      pill: '999px',
    },
    shadow: {
      card: '0 28px 72px rgba(0, 0, 0, 0.36)',
      popup: '0 40px 96px rgba(0, 0, 0, 0.48)',
    },
    fonts: {
      heading: '"Trebuchet MS", "Segoe UI", sans-serif',
      body: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    },
  },
}

