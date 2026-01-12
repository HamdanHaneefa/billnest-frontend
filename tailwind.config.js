/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b5d6e',
        secondary: '#5bb5a2',
        danger: '#dc3545',
        success: '#28a745',
        warning: '#ffc107',
      },
    },
  },
  plugins: [],
}
