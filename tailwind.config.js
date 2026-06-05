/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1931',
          royal: '#1A3D63',
        },
        ice: '#B3CFE5',
        cyan: {
          accent: '#4A7FA7',
        },
        offwhite: '#F6FAFD',
      },
      fontFamily: {
        hypik: ['Hypik', 'sans-serif'],
        space: ['Space Rabbit', 'sans-serif'],
        integral: ['Integral CF', 'sans-serif'],
        norvas: ['Norvas', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
