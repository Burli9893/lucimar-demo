import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F8FA',
        sheet: '#FFFFFF',
        rail: '#EEF1F5',
        'border-grid': '#DCE1EA',
        midnight: '#0B1220',
        'midnight-soft': '#151F33',
        cobalt: '#0A369D',
        'cobalt-hover': '#072775',
        'cobalt-soft': '#EBF1FC',
        'cobalt-deep': '#082B7D',
        amberline: '#B45309',
        'ink-main': '#0F172A',
        'ink-muted': '#475569',
        'open-green': '#157347',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', 'sans-serif'],
        sans: ['"DM Sans Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
