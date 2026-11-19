import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#3b82f6',
          600: '#1d4ed8',
          700: '#001cd9', // Primary CTA button blue
          800: '#020da8', // Vibrant LegalMate Blue from design
          900: '#08123b', // Dark hero gradient, footer & badge dark navy
        },
        legalBlue: '#020DA8',
        badge: {
          sraBg: '#ecfdf5',
          sraText: '#065f46',
          sraBorder: '#a7f3d0',
        },
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        source: ['"Source Sans 3"', 'sans-serif'],
        serif: ['Lora', 'Newsreader', 'Georgia', 'serif'],
        lora: ['Lora', 'serif'],
        inter: ['Inter', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        dock: '0 -4px 24px -2px rgba(8, 18, 59, 0.08)',
      },
    },
  },
  plugins: [],
} satisfies Config;
