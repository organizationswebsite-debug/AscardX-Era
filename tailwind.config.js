/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0e17',
          950: '#05070c',
          900: '#0a0e17',
          800: '#131b2c',
          700: '#202b42',
          600: '#33415c',
        },
        navy: {
          DEFAULT: '#071b3a',
          950: '#050a14',
          900: '#071b3a',
          800: '#0d2650',
          700: '#12326b',
          600: '#1a4286',
        },
        brand: {
          DEFAULT: '#087bff',
          50: '#eff6ff',
          100: '#dcebff',
          200: '#b9d8ff',
          300: '#84baff',
          400: '#4597ff',
          500: '#087bff',
          600: '#0666d6',
          700: '#0650a8',
        },
        gold: {
          DEFAULT: '#facc15',
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10,14,23,0.04), 0 8px 24px -14px rgba(10,14,23,0.10)',
        'card-hover': '0 18px 36px -18px rgba(8,123,255,0.22), 0 6px 16px -8px rgba(10,14,23,0.10)',
        'btn-blue': '0 10px 24px -10px rgba(8,123,255,0.55)',
        'btn-gold': '0 10px 24px -10px rgba(234,179,8,0.55)',
        'panel-soft': '0 24px 60px -28px rgba(10,14,23,0.16), 0 1px 2px rgba(10,14,23,0.04)',
      },
      animation: {
        'marquee-smooth': 'marquee 38s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
