import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FBF8F3',
        surf: '#F5EDE0',
        txt: '#1C1410',
        acc: '#B85C30',
        mut: '#8C7260',
        brd: '#E8DDD0',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(3.5rem, 7vw, 6rem)', { lineHeight: '1.05' }],
        display: ['clamp(2.5rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
        title: ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.2' }],
        body: ['1.0625rem', { lineHeight: '1.75' }],
        small: ['0.875rem', { lineHeight: '1.6' }],
        micro: ['0.6875rem', { lineHeight: '1.4' }],
      },
      spacing: {
        section: 'clamp(5rem, 10vw, 9rem)',
        prose: 'clamp(2rem, 5vw, 5rem)',
      },
      borderRadius: {
        card: '10px',
        btn: '6px',
        pill: '9999px',
      },
    },
  },
  plugins: [],
}

export default config
