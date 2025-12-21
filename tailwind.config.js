/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['VT323', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'brand-pink': '#f9e6f1',
        'brand-green-light': '#e6f9f1',
        'brand-green': '#c6f6d5',
        'brand-gray': '#f5f5f5',
      },
      boxShadow: {
        'neo-sm': '3px 3px 0px 0px rgba(0,0,0,1)',
        neo: '5px 5px 0px 0px rgba(0,0,0,1)',
        'neo-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      },
    },
  },
  plugins: [],
};
