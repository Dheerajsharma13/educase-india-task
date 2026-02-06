/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C25FF',
        'primary-hover': '#5818e6', 
        secondary: '#CEBAFF',
        dark: '#1D2226',
        light: '#919191',
        background: '#F7F8F9',
        card: '#FFFFFF',
        'input-border': '#F3F3F3', 
        'agency-selector': '#F7F8F9',
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
      },
      boxShadow: {
        'card': '0px 4px 20px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
