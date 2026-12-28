/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#FAFDF2',
          surface: '#FFFFFF',
          surface2: '#F2F6DC',
          border: '#E3EAD0',
        },
        light: {
          bg: '#FAFDF2',
          surface: '#FFFFFF',
          surface2: '#F2F6DC',
          border: '#E3EAD0',
        },
        primary: {
          DEFAULT: '#0B0E17',
          dark: '#000000',
          light: '#2C3E50',
        },
        accent: {
          DEFAULT: '#D2FA15',
          dark: '#B2D40B',
          light: '#E4FC3C',
        },
        success: {
          DEFAULT: '#10B981',
        },
        warning: {
          DEFAULT: '#F59E0B',
        },
        danger: {
          DEFAULT: '#EF4444',
        },
        health: '#06B6D4',
      },
    },
  },
  plugins: [],
};
