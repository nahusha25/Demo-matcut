/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        matcut: {
          blue: '#1c4e80',
          'blue-dark': '#153b61',
          'blue-light': '#eef4fa',
          steel: '#9ca0a5',
          'steel-dark': '#3b3f45',
          'steel-darker': '#2a2d32',
          'steel-light': '#f3f4f6',
          gold: '#f4cb63',
          'gold-dark': '#e5b53c',
        },
      },
    },
  },
  plugins: [],
};
