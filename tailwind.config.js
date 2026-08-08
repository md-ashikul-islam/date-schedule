/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#1c1216',
        ivory: '#fff7f2',
        gold: '#c9a36a',
        stone: {
          page: '#f4ebe6',
          card: '#fff7f2',
          line: '#eadfd6',
        },
        ink: {
          DEFAULT: '#3a2428',
          soft: '#7a5f64',
          faint: '#b5a09c',
        },
        rose: {
          DEFAULT: '#8b3a4a',
          deep: '#6b2a38',
          mist: '#f3e4e6',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        letter: '0 30px 80px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
