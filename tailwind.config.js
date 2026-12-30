const defaultTheme = require('tailwindcss/defaultTheme');

// Colours come from CSS variables (defined in src/index.css) so the whole site
// re-themes by flipping a class on <html>. `snow` is a fixed white for text on
// coloured surfaces; everything else follows the theme.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (prefix, steps) => Object.fromEntries(steps.map((s) => [s, v(`${prefix}-${s}`)]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        white: v('white'),
        black: v('black'),
        snow: '#ffffff',
        ink: scale('ink', [950, 900, 800, 700, 600]),
        slate: scale('slate', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
        cyan: scale('cyan', [200, 300]),
        violet: { ...scale('violet', [200, 300]), 950: v('violet-950') },
        emerald: scale('emerald', [300]),
        amber: scale('amber', [200, 300]),
        pink: scale('pink', [300]),
        rose: scale('rose', [300]),
      },
      fontFamily: {
        sans: ['"Outfit"', ...defaultTheme.fontFamily.sans],
        display: ['"Playfair Display"', '"Outfit"', ...defaultTheme.fontFamily.sans],
        mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'grid-move': {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '0 64px' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'grid-move': 'grid-move 3s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
      },
    },
  },
  plugins: [],
};
