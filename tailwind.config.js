/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#14110f',
          soft: '#4b433d',
        },
        paper: '#fbf8f4',
        line: '#e7e1da',
        accent: {
          DEFAULT: '#b8461f',
          deep: '#8f3415',
        },
      },
    },
  },
  plugins: [],
}
