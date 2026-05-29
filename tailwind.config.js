/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C2185B',
        secondary: '#F8E8EE',
        accent: '#C9A84C',
        cream: '#FFFDF9',
        dark: '#1a1a1a',
      },
    },
    fontFamily: {
      'playfair': ['Playfair Display', 'serif'],
      'inter': ['Inter', 'sans-serif'],
    },
  },
  plugins: [],
}