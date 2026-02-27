import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.25rem',
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        lumi: {
          primary: '#00C46A',
          highlight: '#1EE28A',
          bg: '#071E18',
          card: '#0E2A23',
          border: '#163D33',
          text: '#E9FFF7',
          muted: '#9ED6C5',
          hover: '#123B31',
        },
      },
      backgroundImage: {
        'lumi-gradient': 'linear-gradient(135deg, #00C46A 0%, #1EE28A 100%)',
        'lumi-surface': 'linear-gradient(165deg, rgba(14,42,35,0.98), rgba(9,31,25,0.94))',
      },
      boxShadow: {
        card: '0 10px 28px rgba(0,0,0,0.25)',
        glow: '0 0 0 1px rgba(30,226,138,0.2), 0 12px 30px rgba(0,196,106,0.16)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 220ms ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;