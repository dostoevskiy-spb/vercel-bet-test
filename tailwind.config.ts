import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#d4af37',
          light: '#f4d03f',
          dark: '#b8941f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'],
      },
      animation: {
        'gold-flow': 'goldFlow 4s ease infinite',
        'shimmer': 'shimmer 3s infinite',
        'aurora-pulse': 'auroraPulse 4s ease infinite',
        'fall': 'fall linear infinite',
      },
      keyframes: {
        goldFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        auroraPulse: {
          '0%, 100%': {
            boxShadow: '0 10px 40px rgba(212, 175, 55, 0.5), 0 0 30px 8px rgba(212, 175, 55, 0.4)',
          },
          '50%': {
            boxShadow: '0 10px 40px rgba(255, 255, 255, 0.5), 0 0 40px 12px rgba(255, 255, 255, 0.5)',
          },
        },
        fall: {
          '0%': { top: '-10%', transform: 'translateX(0) rotate(0deg)' },
          '50%': { transform: 'translateX(20px) rotate(180deg)' },
          '100%': { top: '110%', transform: 'translateX(0) rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
