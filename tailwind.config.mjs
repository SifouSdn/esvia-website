/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette: deep teal-navy + warm gold (hotel-luxury / warm-home feel)
        ink: {
          DEFAULT: '#0f1b2d',
          soft: '#1b2a41',
        },
        brand: {
          50: '#eefcf9',
          100: '#d4f6ef',
          200: '#aeebe0',
          300: '#79dacb',
          400: '#3fc0b0',
          500: '#1ba596', // primary teal
          600: '#11857a',
          700: '#116a63',
          800: '#135551',
          900: '#144744',
          950: '#052b2a',
        },
        gold: {
          50: '#fbf8ef',
          100: '#f5edd3',
          200: '#ebd9a6',
          300: '#dfbf70',
          400: '#d6a948',
          500: '#c8902f', // accent gold
          600: '#ad7124',
          700: '#8c5421',
          800: '#744421',
          900: '#62391f',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 27, 45, 0.18)',
        lift: '0 24px 60px -20px rgba(15, 27, 45, 0.30)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        'float': 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
