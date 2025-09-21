/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'blush': '#FADBD8',
        'mint': '#DFF4E1',
        'pastel-yellow': '#FFF3CC',
        'warm-gray': '#6B6B6B',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'nunito': ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};