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
        brand: {
          50: '#f1f7f8',
          100: '#dcebed',
          500: '#437b8a',
          600: '#285e70',
          900: '#183748',
        },
        warm: {
          50: '#fffaf4',
          100: '#f7eadb',
          200: '#f2d9bd',
          500: '#b98a5f',
          600: '#96704d',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
