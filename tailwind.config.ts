import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-plus-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-muted': 'rgb(var(--surface-muted) / <alpha-value>)',
        ink: 'rgb(var(--text) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        line: 'rgb(var(--border) / <alpha-value>)',
        accent: {
          from: 'rgb(var(--accent-from) / <alpha-value>)',
          to: 'rgb(var(--accent-to) / <alpha-value>)',
          text: 'rgb(var(--accent-text) / <alpha-value>)',
          soft: 'var(--accent-soft)',
          ink: 'rgb(var(--accent-ink) / <alpha-value>)',
        },
        amberbadge: 'rgb(var(--amber) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};

export default config;
