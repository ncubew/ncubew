/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#228B22',
        'sage-green': '#8FBC8F',
        'mint-green': '#98FB98',
        'dark-teal': '#008080',
        'gas-orange': '#FF8C00',
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Public Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'xl': '0.75rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
