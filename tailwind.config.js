/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Custo-inspired: dark navy/black base + orange accent
        ink: {
          950: '#05070d',
          900: '#0a0e17',
          800: '#0f1522',
          700: '#161d2e',
          600: '#1e2740',
        },
        brand: {
          DEFAULT: '#f97316',
          50: '#fff4ed',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea6207',
          700: '#c2500a',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(249,115,22,0.45)',
        card: '0 20px 45px -20px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,0.5)' },
          '70%': { boxShadow: '0 0 0 16px rgba(37,211,102,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s infinite',
      },
    },
  },
  plugins: [],
}
