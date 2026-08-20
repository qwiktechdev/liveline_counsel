/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50: '#f7f7f7',
          100: '#ececec',
          200: '#d4d4d4',
          300: '#a3a3a3',
          400: '#737373',
          500: '#525252',
          600: '#404040',
          700: '#262626',
          800: '#171717',
          900: '#0a0a0a',
          950: '#050505',
        },
        accent: {
          300: '#dfc88a',
          400: '#c9a962',
          500: '#b8944a',
          600: '#9a7838',
        },
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(0, 0, 0, 0.08)',
        card: '0 8px 32px -8px rgba(0, 0, 0, 0.14)',
        glow: '0 0 40px -8px rgba(201, 169, 98, 0.35)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(5, 5, 5, 0.92) 0%, rgba(23, 23, 23, 0.82) 55%, rgba(5, 5, 5, 0.88) 100%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, rgba(201, 169, 98, 0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(255, 255, 255, 0.04) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(201, 169, 98, 0.06) 0px, transparent 50%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
