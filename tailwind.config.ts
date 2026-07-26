import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        navy: '#0d1b2a',
        charcoal: '#151d2a',
        steel: '#6c778a',
        'steel-light': '#a6b0bf',
        signal: '#3e7bfa',
        line: '#223043',
        paper: '#f5f7fb',
        'paper-dim': '#eef2f7',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(7, 17, 31, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
