/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        tea: {
          50: '#f3f7f0',
          100: '#e3ecdc',
          200: '#c7d9ba',
          300: '#a3bf8f',
          400: '#7ea166',
          500: '#5f8449',
          600: '#496838',
          700: '#3a522e',
          800: '#304227',
          900: '#293823',
        },
        gold: {
          400: '#e6c068',
          500: '#d4a63f',
          600: '#b8862b',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(41, 56, 35, 0.35)',
      },
    },
  },
  plugins: [],
}
