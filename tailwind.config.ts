import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0F1117',
        subtle: '#30363D',
        'orange-accent': '#EA580C',
        'orange-hover': '#D66E0A',
        primary: '#FFFFFF',
        secondary: '#8B949E',
      },
    },
  },
  plugins: [],
  darkMode: ['class'],
}

export default config
