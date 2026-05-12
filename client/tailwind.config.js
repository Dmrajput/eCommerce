/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefdf4',
          100: '#d9fbe4',
          200: '#b5f2ca',
          300: '#7ce5a2',
          400: '#3dcb73',
          500: '#18a957',
          600: '#118244',
          700: '#0d6636',
          800: '#0a522d',
          900: '#083d23'
        },
        surface: '#0f172a'
      },
      boxShadow: {
        glow: '0 20px 60px rgba(24, 169, 87, 0.18)'
      },
      backgroundImage: {
        'mesh': 'radial-gradient(circle at top left, rgba(24,169,87,0.2), transparent 30%), radial-gradient(circle at top right, rgba(15,23,42,0.12), transparent 35%), linear-gradient(135deg, #f8fbf7 0%, #f1f7f0 100%)'
      }
    }
  },
  plugins: []
};