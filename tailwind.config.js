/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        village: {
          50: '#eefbf3',
          100: '#d7f4e2',
          500: '#22a35a',
          600: '#168346',
          700: '#126b3b',
          900: '#0b3f25',
        },
      },
      boxShadow: {
        soft: '0 16px 40px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
