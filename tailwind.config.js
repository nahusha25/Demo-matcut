/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#142640',
          900: '#1d3557',
          850: '#223d63',
          800: '#26446e',
          700: '#2e5180',
        },
        navy: {
          DEFAULT: '#1d3557',
          dark: '#142640',
          light: '#2b4c7e',
        },
        gold: {
          DEFAULT: '#d4a64a',
          hover: '#be9036',
        },
        steel: {
          50: '#faf8f2',
          100: '#f5f1e8',
          200: '#d6cfc2',
          300: '#c7beb0',
          600: '#4a5568',
          900: '#1f2933',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
