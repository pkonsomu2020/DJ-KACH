/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-red': '#ef0b0d',
        'brand-black': '#0d0c0c',
      },
    },
  },
  plugins: [],
};
