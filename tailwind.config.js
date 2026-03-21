/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
      colors: {
        ink: '#1a1714',
        'warm-white': '#faf8f4',
        sand: '#f0ebe0',
        parchment: '#e2d9c8',
        copper: '#b8722e',
        'copper-mid': '#c8854a',
        grey: '#8c8278',
        'grey-light': '#c0b8ac',
      },
      borderRadius: {
        none: '0',
      },
      spacing: {
        '96px': '96px',
      },
    },
  },
  plugins: [],
};
