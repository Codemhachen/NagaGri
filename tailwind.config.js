/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: '#1e4d2b',
        pine:   '#2d6a4f',
        sage:   '#52b788',
        mint:   '#95d5b2',
        cream:  '#faf7f0',
        gold:   '#c9922a',
        amber:  '#e6a817',
      },
      fontFamily: {
        sans:    ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
