import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#050816',
          900: '#0b122d',
          700: '#19254d',
          500: '#3563eb',
          300: '#7da8ff',
        },
      },
      boxShadow: {
        glow: '0 0 60px rgba(53, 99, 235, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
