export default {
  content: [
    './app/components/**/*.{vue,ts}',
    './app/pages/**/*.vue',
    './app/app.vue',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--tw-color-primary) / <alpha-value>)',
        text: 'rgb(var(--tw-color-text) / <alpha-value>)',
        surface: 'rgb(var(--tw-color-surface) / <alpha-value>)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        popup: 'var(--shadow-popup)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
    },
  },
}
