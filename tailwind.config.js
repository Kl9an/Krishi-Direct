/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        krishi: {
          forest: {
            light: '#3C6E47',
            DEFAULT: '#1E3F20',
            dark: '#142B16',
          },
          clay: {
            light: '#F08C68',
            DEFAULT: '#C85A32',
            dark: '#9A3A16',
          },
          amber: {
            light: '#FBBF24',
            DEFAULT: '#D97706',
            dark: '#B45309',
          },
          cream: {
            light: '#FAF9F6',
            DEFAULT: '#F7F5F0',
            dark: '#EAE6DF',
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Mukta', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
