/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF6FF',
          100: '#D9EAFF',
          200: '#B3D5FF',
          300: '#8CC0FF',
          400: '#66ABFF',
          500: '#3F96FF',
          600: '#1A81FF',
          700: '#0068E6',
          800: '#0052B4',
          900: '#003B82',
        },
      },
      boxShadow: {
        soft: '0 8px 24px rgba(16, 24, 40, 0.08)',
      },
      borderRadius: {
        '4xl': '2rem'
      }
    },
  },
  plugins: [],
}
