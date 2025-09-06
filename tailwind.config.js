/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#007bff', // A professional blue
          dark: '#0056b3',
          light: '#66b3ff',
        },
        secondary: {
          DEFAULT: '#6c757d', // Muted grey
          dark: '#5a6268',
          light: '#8d949c',
        },
        accent: {
          DEFAULT: '#28a745', // A subtle green for highlights
          dark: '#218838',
        },
        background: '#f8f9fa', // Light background
        text: '#343a40', // Dark text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern sans-serif font
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}