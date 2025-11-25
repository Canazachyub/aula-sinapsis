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
          DEFAULT: '#2c5aa0',
          dark: '#1e3a5f',
        },
        accent: '#4a90e2',
        biomedicas: '#20c997',
        ingenerias: '#fd7e14',
        sociales: '#6f42c1',
        sidebar: '#f7f9fc',
        'text-primary': '#2c3e50',
        'text-secondary': '#5a6c7d',
        'border-color': '#e1e8ed',
        'hover-bg': '#e8f1ff',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      spacing: {
        'header': '60px',
        'header-mobile': '50px',
        'sidebar': '320px',
        'sidebar-collapsed': '60px',
        'bottom-nav': '56px',
      },
      animation: {
        'spin-slow': 'spin 1s linear infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
